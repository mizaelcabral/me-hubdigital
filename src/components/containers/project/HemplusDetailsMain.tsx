import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import hemplusCenaOne from "public/images/projects/projeto-hemplus/HEMPLUS-CENA-01.png";
import hemplusCenaTwo from "public/images/projects/projeto-hemplus/HEMPLUS-CENA-02.png";
import hemplusCenaThree from "public/images/projects/projeto-hemplus/HEMPLUS-CENA-03.png";
import hemplusImg01 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-01.png";
import hemplusImg02 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-02.png";
import hemplusImg03 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-03.png";
import hemplusImg04 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-04.png";
import hemplusImg05 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-05.png";
import hemplusImg06 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-06.png";
import hemplusImg07 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-07.png";
import hemplusImg09 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-09.png";
import hemplusImg10 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-10.png";
import hemplusImg11 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-11.png";
import hemplusImg12 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-12.png";
import hemplusImg13 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-13.png";
import hemplusImg14 from "public/images/projects/projeto-hemplus/PROJETO-HEMPLUS-ID-IMAGE-14.png";
import iconone from "public/images/projects/icon-one.png";
import icontwo from "public/images/projects/icon-two.png";
import iconthree from "public/images/projects/icon-three.png";
import { useLanguage } from "@/context/LanguageContext";

const SCENES = [hemplusCenaOne, hemplusCenaTwo, hemplusCenaThree];
const GALLERY = [
  hemplusImg01,
  hemplusImg02,
  hemplusImg03,
  hemplusImg04,
  hemplusImg05,
  hemplusImg06,
  hemplusImg07,
  hemplusImg09,
  hemplusImg10,
  hemplusImg11,
  hemplusImg12,
  hemplusImg13,
  hemplusImg14,
];

const HemplusDetailsMain = () => {
  const { t } = useLanguage();

  return (
    <section className="section project-d">
      <div className="container">
        <div className="row gaper">
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.hemplus.h1}</h3>
              <p>{t.hemplus.p1}</p>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.hemplus.h2}</h3>
              <p>{t.hemplus.p2}</p>
              <ul>
                {t.hemplus.bullets.map((item, idx) => (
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
                          alt={`Hemplus Wellness 0${idx + 1}`}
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
                <h5>{t.hemplus.metaSegment}</h5>
                <p>{t.hemplus.metaSegmentVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconone} alt={t.hemplus.metaSegment} />
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.hemplus.metaWebsite}</h5>
                <p>
                  <Link
                    href="https://hempluswellness.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-1"
                  >
                    hempluswellness.com{" "}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ fontSize: "12px" }}
                    ></i>
                  </Link>
                </p>
              </div>
              <div className="thumb">
                <Link
                  href="https://hempluswellness.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hemplus Wellness"
                >
                  <Image src={icontwo} alt={t.hemplus.metaWebsite} />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.hemplus.metaTech}</h5>
                <p>{t.hemplus.metaTechVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconthree} alt={t.hemplus.metaTech} />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.hemplus.overviewTitle}</h3>
              <p>{t.hemplus.overviewP1}</p>
              <p>{t.hemplus.overviewP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://hempluswellness.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.hemplus.visitBtn}{" "}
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
                  {t.hemplus.quote}
                </blockquote>
              </div>
              <div className="author">
                <h4>{t.hemplus.quoteAuthor}</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.hemplus.resultsTitle}</h3>
              <p>{t.hemplus.resultsP1}</p>
              <p>{t.hemplus.resultsP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://hempluswellness.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.hemplus.exploreBtn}{" "}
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
                  alt={`Hemplus Wellness ${String(idx + 1).padStart(2, "0")}`}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default HemplusDetailsMain;
