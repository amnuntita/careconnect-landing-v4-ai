import { notFound } from "next/navigation";

import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import { postTag } from "@/sanity/lib/post-tag";
import { POST_QUERY } from "@/sanity/lib/queries";
import type { PostData } from "@/sanity/lib/types";

type Params = { slug: string };

// Match the article page: serve cached images, refresh at least hourly, and
// pick up newly published slugs without a redeploy.
export const revalidate = 3600;
export const dynamicParams = true;
export const runtime = "nodejs";
export const alt = "CareConnect";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

async function getPost(slug: string): Promise<PostData | null> {
  return sanityFetch<PostData | null>({
    query: POST_QUERY,
    params: { slug },
    tags: ["post", postTag(slug)],
  });
}

export default async function Image({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  // Prefer a CMS social image when the post has one.
  const cmsImage = post.seo?.ogImage ?? post.coverImage;
  if (cmsImage?.asset) {
    const url = urlFor(cmsImage).width(1200).height(630).fit("crop").format("jpg").url();
    const response = await fetch(url, {
      next: { revalidate: 3600, tags: ["post", postTag(slug)] },
    });
    if (response.ok) {
      return new Response(response.body, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        },
      });
    }
  }

  return ogCardImage(post.title);
}
