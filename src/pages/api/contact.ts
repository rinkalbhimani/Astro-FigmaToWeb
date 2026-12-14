import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { escapeHtml, validateContactPayload } from '../../lib/validation/contact';

export const prerender = false;

const MIN_SUBMIT_MS = 2000;
const DUPLICATE_WINDOW_MS = 30_000;
const recentSubmissions = new Map<string, number>();

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function getEnvValue(key: string): string {
  const fromImportMeta = (import.meta.env as Record<string, string | undefined>)[key];
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  return (fromImportMeta ?? fromProcess ?? '').trim();
}

export const POST: APIRoute = async ({ request }) => {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Unsupported content type.' }, 400);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  // Spam protection: honeypot field
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ ok: false, error: 'Submission rejected.' }, 400);
  }

  // Spam protection: minimum fill time
  if (typeof payload.startedAt === 'number') {
    const elapsed = Date.now() - payload.startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
      return jsonResponse(
        { ok: false, error: 'Please take a moment to review your details before submitting.' },
        400
      );
    }
  }

  // Server-side validation
  const validation = validateContactPayload(payload);
  if (!validation.valid || !validation.data) {
    return jsonResponse(
      {
        ok: false,
        error: Object.values(validation.errors)[0] || 'Please check the required fields.',
        errors: validation.errors,
      },
      400
    );
  }

  const data = validation.data;

  // Duplicate submission guard within short window (per warm function instance)
  const dedupeKey = `${data.email.toLowerCase()}|${data.phone.replace(/\D/g, '')}`;
  const now = Date.now();
  const previousAt = recentSubmissions.get(dedupeKey);
  if (previousAt && now - previousAt < DUPLICATE_WINDOW_MS) {
    return jsonResponse(
      {
        ok: false,
        error: 'Your request was already received. Please wait a moment before submitting again.',
      },
      429
    );
  }

  // Read server-only Resend credentials
  const resendApiKey = getEnvValue('RESEND_API_KEY');
  const toEmail = getEnvValue('CONTACT_TO_EMAIL');
  const fromEmail = getEnvValue('CONTACT_FROM_EMAIL');

  if (!resendApiKey || !toEmail || !fromEmail) {
    console.error('Missing server email configuration (RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL).');
    return jsonResponse(
      {
        ok: false,
        error: 'Email delivery is not configured yet. Please call 732-866-1661 for immediate assistance.',
      },
      503
    );
  }

  const servicesList = data.services.length > 0 ? data.services.join(', ') : 'Not specified';
  const addonsList = data.addons.length > 0 ? data.addons.join(', ') : 'None selected';

  const htmlBody = `
    <h2>New Estimate Request — Paver Patio NJ</h2>
    <table cellpadding="6" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: 14px;">
      <tr><td><strong>Full Name:</strong></td><td>${escapeHtml(data.name)}</td></tr>
      <tr><td><strong>Email:</strong></td><td>${escapeHtml(data.email)}</td></tr>
      <tr><td><strong>Phone:</strong></td><td>${escapeHtml(data.phone)}</td></tr>
      <tr><td><strong>Project Address:</strong></td><td>${escapeHtml(data.address)}, ${escapeHtml(data.city)}, NJ ${escapeHtml(data.zip)}</td></tr>
      <tr><td><strong>Services:</strong></td><td>${escapeHtml(servicesList)}</td></tr>
      <tr><td><strong>Add-Ons:</strong></td><td>${escapeHtml(addonsList)}</td></tr>
      <tr><td><strong>Referral Source:</strong></td><td>${escapeHtml(data.referral || 'Not specified')}</td></tr>
      <tr><td><strong>Timeline:</strong></td><td>${escapeHtml(data.timeline || 'Not specified')}</td></tr>
      <tr><td><strong>Project Details:</strong></td><td>${escapeHtml(data.notes || 'None provided')}</td></tr>
    </table>
  `;

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `New Estimate Request from ${data.name} (${data.city})`,
      html: htmlBody,
    });

    if (error) {
      console.error('Resend API error:', error);
      return jsonResponse(
        { ok: false, error: 'Unable to send your request right now. Please try again or call 732-866-1661.' },
        502
      );
    }

    recentSubmissions.set(dedupeKey, now);
    return jsonResponse(
      {
        ok: true,
        message: 'Thank you! Your estimate request has been sent. Our team will contact you shortly.',
      },
      200
    );
  } catch (err) {
    console.error('Unexpected error sending contact email:', err);
    return jsonResponse(
      { ok: false, error: 'Unable to send your request right now. Please try again or call 732-866-1661.' },
      500
    );
  }
};
