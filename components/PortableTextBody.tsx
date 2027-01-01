import { PortableText, type PortableTextComponents } from "next-sanity";
import Image from "next/image";

import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/sanity/lib/types";
import type { PortableTextBlock } from "next-sanity";

// Existing stroke-page link targets this article at #cost. The matching
// heading is rendered with that id; visible heading text is unchanged.
const DISCHARGE_COST_HEADING = "13. ค่าใช้จ่ายและสิทธิการรักษา";

function blockText(value: PortableTextBlock | undefined): string {
  return (value?.children ?? [])
    .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
    .join("");
}

function componentsFor(slug?: string): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: ({ children, value }) => {
        const id =
          slug === "stroke-after-discharge-guide" &&
          blockText(value) === DISCHARGE_COST_HEADING
            ? "cost"
            : undefined;
        return (
          <h2 className="h2" id={id}>
            {children}
          </h2>
        );
      },
      h3: ({ children }) => <h3 className="h3">{children}</h3>,
      h4: ({ children }) => <h4>{children}</h4>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    marks: {
      link: ({ children, value }) => {
        const href: string = value?.href ?? "#";
        const external = /^https?:\/\//.test(href);
        return (
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }: { value: SanityImage & { caption?: string } }) => {
        if (!value?.asset) return null;
        return (
          <figure className="post-figure">
            <Image
              src={urlFor(value).width(1600).fit("max").auto("format").url()}
              alt={value.alt ?? ""}
              width={1600}
              height={900}
              sizes="(max-width: 768px) 100vw, 768px"
              className="post-figure-img"
            />
            {value.caption ? (
              <figcaption>{value.caption}</figcaption>
            ) : null}
          </figure>
        );
      },
    },
  };
}

export function PortableTextBody({
  value,
  slug,
}: {
  value: PortableTextBlock[];
  slug?: string;
}) {
  return (
    <div className="post-body">
      <PortableText value={value} components={componentsFor(slug)} />
    </div>
  );
}
