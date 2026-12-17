import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import acolheCenaOne from "public/images/projects/projeto-acolhe/ACOLHE-CENA-01.png";
import acolheCenaTwo from "public/images/projects/projeto-acolhe/ACOLHE-CENA-02.png";
import acolheCenaThree from "public/images/projects/projeto-acolhe/ACOLHE-CENA-03.png";
import acolheImg01 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-01.png";
import acolheImg02 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-02.png";
import acolheImg03 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-03.png";
import acolheImg04 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-04.png";
import acolheImg05 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-05.png";
import acolheImg06 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-06.png";
import acolheImg07 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-07.png";
import acolheImg08 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-08.png";
import acolheImg09 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-09.png";
import acolheImg10 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-10.png";
import acolheImg11 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-11.png";
import acolheImg12 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-12.png";
import acolheImg13 from "public/images/projects/projeto-acolhe/PROJETO-ACOLHE-ID-IMAGE-13.png";
import iconone from "public/images/projects/icon-one.png";
import icontwo from "public/images/projects/icon-two.png";
import iconthree from "public/images/projects/icon-three.png";
import { useLanguage } from "@/context/LanguageContext";

const SCENES = [acolheCenaOne, acolheCenaTwo, acolheCenaThree];
const GALLERY = [
  acolheImg01,
  acolheImg02,
  acolheImg03,
  acolheImg04,
  acolheImg05,
  acolheImg06,
  acolheImg07,
  acolheImg08,
  acolheImg09,
  acolheImg10,
  acolheImg11,
  acolheImg12,
  acolheImg13,
];

const AcolheDetailsMain = () => {
  const { t } = useLanguage();

  return (
    <section className="section project-d">
      <div className="container">
        <div className="row gaper">
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.acolhe.h1}</h3>
              <p>{t.acolhe.p1}</p>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.acolhe.h2}</h3>
              <p>{t.acolhe.p2}</p>
              <ul>
                {t.acolhe.bullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="poster__slider-wrapper">
              <div className="poster__slider-w">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={30}
                  slidesPerGroup={1}
                  speed={800}
                  loop={true}
                  centeredSlides={false}
                  modules={[Autoplay, Navigation]}
                  autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  navigation={{
                    nextEl: ".next-project-d",
                    prevEl: ".prev-project-d",
                  }}
                  className="poster__slider"
                >
                  {SCENES.map((img, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="poster__slider-single">
                        <Image
                          src={img}
                          alt={`Acolhe Cannabis 0${idx + 1}`}
                          priority={idx === 0}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="slide-group">
                <button
                  aria-label="previous item"
                  className="slide-btn prev-project-d"
                >
                  <i className="fa-light fa-angle-left"></i>
                </button>
                <button
                  aria-label="next item"
                  className="slide-btn next-project-d"
                >
                  <i className="fa-light fa-angle-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row gaper fade-wrapper">
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.acolhe.metaSegment}</h5>
                <p>{t.acolhe.metaSegmentVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconone} alt={t.acolhe.metaSegment} />
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.acolhe.metaWebsite}</h5>
                <p>
                  <Link
                    href="https://www.acolhecannabis.org.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-1"
                  >
                    acolhecannabis.org.br{" "}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ fontSize: "12px" }}
                    ></i>
                  </Link>
                </p>
              </div>
              <div className="thumb">
                <Link
                  href="https://www.acolhecannabis.org.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Acolhe Cannabis"
                >
                  <Image src={icontwo} alt={t.acolhe.metaWebsite} />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.acolhe.metaTech}</h5>
                <p>{t.acolhe.metaTechVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconthree} alt={t.acolhe.metaTech} />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.acolhe.overviewTitle}</h3>
              <p>{t.acolhe.overviewP1}</p>
              <p>{t.acolhe.overviewP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://www.acolhecannabis.org.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.acolhe.visitBtn}{" "}
                  <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="quote-pj">
              <div className="cont">
                <div className="quote">
                  <i className="fa-solid fa-quote-right"></i>
                </div>
                <blockquote className="secondary-text">
                  {t.acolhe.quote}
                </blockquote>
              </div>
              <div className="author">
                <h4>{t.acolhe.quoteAuthor}</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.acolhe.resultsTitle}</h3>
              <p>{t.acolhe.resultsP1}</p>
              <p>{t.acolhe.resultsP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://www.acolhecannabis.org.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.acolhe.exploreBtn}{" "}
                  <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="project-d__slider-w section__content-cta">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          slidesPerGroup={1}
          speed={800}
          loop={true}
          centeredSlides={true}
          modules={[Autoplay]}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            1400: {
              slidesPerView: 5,
              centeredSlides: true,
            },
            1200: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 2,
            },
          }}
          className="project-d__slider"
        >
          {GALLERY.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="project-d__slider-single">
                <Image
                  src={img}
                  alt={`Acolhe Cannabis ${String(idx + 1).padStart(2, "0")}`}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default AcolheDetailsMain;
