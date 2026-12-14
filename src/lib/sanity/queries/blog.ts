import { fetchSanity, groq } from './index';

export interface SanityImageField {
  asset?: {
    _id: string;
    url: string;
    metadata?: {
      dimensions?: {
        width: number;
        height: number;
      };
    };
  };
  alt?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface BlogAuthor {
  name: string;
  role?: string;
  image?: SanityImageField;
}

export interface BlogCategory {
  _id?: string;
  title: string;
  slug: string;
  description?: string;
}

export interface BlogPostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  featuredImage?: SanityImageField;
  author?: BlogAuthor;
  category?: BlogCategory;
}

export interface BlogPost extends BlogPostSummary {
  body: Array<Record<string, unknown>>;
  seoTitle?: string;
  seoDescription?: string;
}

const POST_SUMMARY_PROJECTION = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featuredImage {
    alt,
    hotspot,
    crop,
    asset->{
      _id,
      url,
      metadata {
        dimensions
      }
    }
  },
  author->{
    name,
    role
  },
  category->{
    _id,
    title,
    "slug": slug.current
  }
`;

export const POSTS_QUERY = groq`
  *[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)]
  | order(publishedAt desc) {
    ${POST_SUMMARY_PROJECTION}
  }
`;

export const POST_SLUGS_QUERY = groq`
  *[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] {
    "slug": slug.current
  }
`;

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    seoTitle,
    seoDescription,
    featuredImage {
      alt,
      hotspot,
      crop,
      asset->{
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    author->{
      name,
      role,
      image {
        alt,
        asset->{
          _id,
          url
        }
      }
    },
    category->{
      _id,
      title,
      "slug": slug.current
    },
    body[] {
      ...,
      _type == "image" => {
        ...,
        asset->{
          _id,
          url,
          metadata {
            dimensions
          }
        }
      }
    }
  }
`;

export const CATEGORIES_QUERY = groq`
  *[_type == "category" && !(_id in path("drafts.**")) && defined(slug.current)]
  | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description
  }
`;

export const RELATED_POSTS_QUERY = groq`
  *[
    _type == "post" &&
    !(_id in path("drafts.**")) &&
    defined(slug.current) &&
    _id != $currentId
  ] | order((category->slug.current == $categorySlug) desc, publishedAt desc)[0...3] {
    ${POST_SUMMARY_PROJECTION}
  }
`;

/**
 * Fetches all published blog posts sorted newest-first.
 */
export async function getAllBlogPosts(): Promise<BlogPostSummary[]> {
  return fetchSanity<BlogPostSummary[]>(POSTS_QUERY);
}

/**
 * Fetches all published post slugs for static path generation.
 */
export async function getAllBlogSlugs(): Promise<Array<{ slug: string }>> {
  return fetchSanity<Array<{ slug: string }>>(POST_SLUGS_QUERY);
}

/**
 * Fetches a single published blog post by its slug.
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return fetchSanity<BlogPost | null>(POST_BY_SLUG_QUERY, {
    params: { slug },
  });
}

/**
 * Fetches all published blog categories.
 */
export async function getAllBlogCategories(): Promise<BlogCategory[]> {
  return fetchSanity<BlogCategory[]>(CATEGORIES_QUERY);
}

/**
 * Fetches up to 3 related published posts, prioritizing the same category.
 */
export async function getRelatedBlogPosts(
  currentId: string,
  categorySlug?: string
): Promise<BlogPostSummary[]> {
  return fetchSanity<BlogPostSummary[]>(RELATED_POSTS_QUERY, {
    params: {
      currentId,
      categorySlug: categorySlug ?? '',
    },
  });
}
