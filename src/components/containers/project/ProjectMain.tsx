import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import hrsix from "public/images/projects/hr-six.png";
import abblaCapa from "public/images/projects/projeto-abbla/PROJETO-ABBLA-CAPA.png";
import quraCapa from "public/images/projects/projeto-qura/PROJETO-QURA-CAPA.png";
import rootcareCapa from "public/images/projects/projeto-rootcare/PROJETO-ROOTCARE-CAPA.png";
import hemplusCapa from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-CAPA.png";
import vitanabisCapa from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-CAPA.png";
import abrarioCapa from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-CAPA.png";
import acolherMacaeCapa from "public/images/projects/projeto-acolher-macae/PROJETO-ACOLHER-MACAE-CAPA.png";
import acolheCapa from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-CAPA.png";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);
const ProjectMain = () => {
  const slider = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ele = slider.current;
    if (!ele) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 992px)", () => {
      const rightSections = gsap.utils.toArray(".project-sl__single", ele);

      gsap.to(rightSections, {
        xPercent: -100 * (rightSections.length - 3),
        ease: "none",
        scrollTrigger: {
          trigger: ele,
          pin: true,
          invalidateOnRefresh: true,
          start: "center center-=100",
          scrub: 1,
          end: () => "+=" + (slider.current?.offsetWidth || 0),
          markers: false,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollCarousel = (direction: "prev" | "next") => {
    const ele = slider.current;
    if (!ele) return;
    const step = 280;
    ele.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const cards = [
    {
      href: "project-abbla",
      img: abblaCapa,
      line1: t.projectsMain.abblaLine1,
      line2: t.projectsMain.abblaLine2,
    },
    {
      href: "project-qura",
      img: quraCapa,
      line1: t.projectsMain.quraLine1,
      line2: t.projectsMain.quraLine2,
    },
    {
      href: "project-rootcare",
      img: rootcareCapa,
      line1: t.projectsMain.rootcareLine1,
      line2: t.projectsMain.rootcareLine2,
    },
    {
      href: "project-hemplus",
      img: hemplusCapa,
      line1: t.projectsMain.hemplusLine1,
      line2: t.projectsMain.hemplusLine2,
    },
    {
      href: "project-vitanabis",
      img: vitanabisCapa,
      line1: t.projectsMain.vitanabisLine1,
      line2: t.projectsMain.vitanabisLine2,
    },
    {
      href: "project-abrario",
      img: abrarioCapa,
      line1: t.projectsMain.abrarioLine1,
      line2: t.projectsMain.abrarioLine2,
    },
    {
      href: "project-acolher-macae",
      img: acolherMacaeCapa,
      line1: t.projectsMain.acolherMacaeLine1,
      line2: t.projectsMain.acolherMacaeLine2,
    },
    {
      href: "project-acolhe",
      img: acolheCapa,
      line1: t.projectsMain.acolheLine1,
      line2: t.projectsMain.acolheLine2,
    },
    {
      href: "project-single",
      img: hrsix,
      line1: t.projectsMain.webLine1,
      line2: t.projectsMain.webLine2,
    },
  ];

  return (
    <>
      <section className="section project-sl" ref={slider}>
        {cards.map((card, idx) => (
          <div className="project-sl__single" key={idx}>
            <div className="thumb">
              <Link href={card.href}>
                <Image src={card.img} alt={`${card.line1} ${card.line2}`} />
              </Link>
            </div>
            <div className="content">
              <h2>
                <Link href={card.href}>
                  {card.line1}
                  <br />
                  {card.line2}
                </Link>
              </h2>
            </div>
          </div>
        ))}
      </section>
      <div className="project-sl-mobile-nav d-flex d-lg-none">
        <button
          type="button"
          aria-label="previous project"
          className="slide-btn"
          onClick={() => scrollCarousel("prev")}
        >
          <i className="fa-light fa-angle-left"></i>
        </button>
        <button
          type="button"
          aria-label="next project"
          className="slide-btn"
          onClick={() => scrollCarousel("next")}
        >
          <i className="fa-light fa-angle-right"></i>
        </button>
      </div>
    </>
  );
};

export default ProjectMain;
