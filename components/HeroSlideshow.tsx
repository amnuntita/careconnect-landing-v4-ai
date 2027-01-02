"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

// Real CareConnect home visits (written consent). Alt text describes the
// frame only: no patient names and no outcome claims.
const SLIDES = [
  {
    src: "/images/patients/1.jpg",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยสูงอายุบริหารแขนบนม้านั่งไม้ที่บ้าน",
  },
  {
    src: "/images/patients/2.jpg",
    alt: "ผู้ป่วยนั่งที่ขอบเตียงข้างวอล์กเกอร์ โดยมีนักกายภาพบำบัดยืนประคอง",
  },
  {
    src: "/images/patients/3.jpg",
    alt: "นักกายภาพบำบัดช่วยพยุงผู้ป่วยขณะฝึกยืนในบ้าน",
  },
  {
    src: "/images/patients/4.jpg",
    alt: "แพทย์กำลังตรวจและขยับขาผู้ป่วยที่นอนบนเตียงที่บ้าน",
  },
  {
    src: "/images/patients/5.jpg",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยสูงอายุบริหารแขนขณะนั่งที่ขอบเตียง",
  },
  {
    src: "/images/patients/6.jpg",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยฝึกก้าวข้ามห่วงที่ลานบ้าน",
  },
  {
    src: "/images/patients/7.jpg",
    alt: "ผู้ป่วยฝึกเดินขึ้นทางลาดที่มีราวจับ โดยมีผู้ดูแลอยู่ข้าง ๆ",
  },
  {
    src: "/images/patients/8.jpg",
    alt: "นักกายภาพบำบัดยืนข้างเตียงขณะผู้ป่วยนอนติดอุปกรณ์ตรวจที่บ้าน",
  },
  {
    src: "/images/patients/9.jpg",
    alt: "ผู้ป่วยสูงอายุฝึกโน้มตัวไปข้างหน้าบนเก้าอี้ โดยมีนักกายภาพช่วยประคอง",
  },
  {
    src: "/images/patients/10.jpg",
    alt: "นักกายภาพบำบัดใช้เครื่องมือบำบัดบริเวณบ่าของผู้ป่วยที่นั่งอยู่ที่บ้าน",
  },
];

function withSlide(prev: Set<number>, indexes: number[]) {
  let changed = false;
  const next = new Set(prev);
  for (const i of indexes) {
    if (!next.has(i)) {
      next.add(i);
      changed = true;
    }
  }
  return changed ? next : prev;
}

export function HeroSlideshow() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 80 }, [
    Fade(),
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: false }),
  ]);
  // Native lazy-loading still fetches the next fade frames: they sit just
  // off-canvas in the flex track, inside Chrome's lazy-load margin. Keep
  // later photos out of the DOM until the slideshow needs them.
  const [readySlides, setReadySlides] = useState(() => new Set([0]));

  useEffect(() => {
    if (!emblaApi) return;
    const n = SLIDES.length;

    const onSelect = () => {
      const i = emblaApi.selectedScrollSnap();
      setReadySlides((prev) =>
        withSlide(prev, [i, (i + 1) % n, (i - 1 + n) % n]),
      );
    };

    // Give the first frame time to finish before fetching the next one.
    // Autoplay waits 5s, so this still leaves time to avoid a blank fade.
    const upcoming = window.setTimeout(() => {
      setReadySlides((prev) => withSlide(prev, [1]));
    }, 1500);
    emblaApi.on("select", onSelect);
    return () => {
      window.clearTimeout(upcoming);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="hero-slideshow" ref={emblaRef} role="img" aria-label="ภาพประกอบ: นักกายภาพบำบัดกำลังดูแลผู้สูงอายุที่บ้าน">
      <div className="hero-slideshow__container">
        {SLIDES.map((slide, i) => (
          <div className="hero-slideshow__slide" key={slide.src}>
            {readySlides.has(i) ? (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 880px) 100vw, 50vw"
                quality={60}
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
