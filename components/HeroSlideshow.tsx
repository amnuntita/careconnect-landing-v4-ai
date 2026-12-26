"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

// Real CareConnect home visits (written consent). Alt text describes the
// frame only: no patient names and no outcome claims.
const SLIDES = [
  {
    src: "/images/patients/1.png",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยสูงอายุบริหารแขนบนม้านั่งไม้ที่บ้าน",
  },
  {
    src: "/images/patients/2.png",
    alt: "ผู้ป่วยนั่งที่ขอบเตียงข้างวอล์กเกอร์ โดยมีนักกายภาพบำบัดยืนประคอง",
  },
  {
    src: "/images/patients/3.png",
    alt: "นักกายภาพบำบัดช่วยพยุงผู้ป่วยขณะฝึกยืนในบ้าน",
  },
  {
    src: "/images/patients/4.png",
    alt: "แพทย์กำลังตรวจและขยับขาผู้ป่วยที่นอนบนเตียงที่บ้าน",
  },
  {
    src: "/images/patients/5.png",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยสูงอายุบริหารแขนขณะนั่งที่ขอบเตียง",
  },
  {
    src: "/images/patients/6.png",
    alt: "นักกายภาพบำบัดช่วยผู้ป่วยฝึกก้าวข้ามห่วงที่ลานบ้าน",
  },
  {
    src: "/images/patients/7.png",
    alt: "ผู้ป่วยฝึกเดินขึ้นทางลาดที่มีราวจับ โดยมีผู้ดูแลอยู่ข้าง ๆ",
  },
  {
    src: "/images/patients/8.png",
    alt: "นักกายภาพบำบัดยืนข้างเตียงขณะผู้ป่วยนอนติดอุปกรณ์ตรวจที่บ้าน",
  },
  {
    src: "/images/patients/9.png",
    alt: "ผู้ป่วยสูงอายุฝึกโน้มตัวไปข้างหน้าบนเก้าอี้ โดยมีนักกายภาพช่วยประคอง",
  },
  {
    src: "/images/patients/10.png",
    alt: "นักกายภาพบำบัดใช้เครื่องมือบำบัดบริเวณบ่าของผู้ป่วยที่นั่งอยู่ที่บ้าน",
  },
];

export function HeroSlideshow() {
  const [emblaRef] = useEmblaCarousel({ loop: true, duration: 80 }, [
    Fade(),
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: false }),
  ]);

  return (
    <div className="hero-slideshow" ref={emblaRef} role="img" aria-label="ภาพประกอบ: นักกายภาพบำบัดกำลังดูแลผู้สูงอายุที่บ้าน">
      <div className="hero-slideshow__container">
        {SLIDES.map((slide, i) => (
          <div className="hero-slideshow__slide" key={slide.src}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 880px) 100vw, 50vw"
              preload={i === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
