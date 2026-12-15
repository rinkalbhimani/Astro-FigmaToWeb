// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sanity from '@sanity/astro';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const projectId = env.PUBLIC_SANITY_PROJECT_ID;
const dataset = env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = env.PUBLIC_SANITY_API_VERSION || '2025-01-01';

// https://astro.build/config
export default defineConfig({
  adapter: netlify({
    devFeatures: {
      edgeFunctions: false,
      images: true,
      environmentVariables: false,
    },
  }),
  integrations: [
    ...(projectId
      ? [
          sanity({
            projectId,
            dataset,
            apiVersion,
            useCdn: process.env.NODE_ENV === 'production',
          }),
        ]
      : []),
  ],
});
