import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import abrarioCenaOne from "public/images/projects/projeto-abrario/ABRARIO-CENA-01.png";
import abrarioCenaTwo from "public/images/projects/projeto-abrario/ABRARIO-CENA-02.png";
import abrarioCenaThree from "public/images/projects/projeto-abrario/ABRARIO-CENA-03.png";
import abrarioImg01 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-01.png";
import abrarioImg02 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-02.png";
import abrarioImg03 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-03.png";
import abrarioImg04 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-04.png";
import abrarioImg05 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-05.png";
import abrarioImg06 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-06.png";
import abrarioImg07 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-07.png";
import abrarioImg08 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-08.png";
import abrarioImg09 from "public/images/projects/projeto-abrario/PROJETO-ABRARIO-ID-IMAGE-09.png";
import iconone from "public/images/projects/icon-one.png";
import icontwo from "public/images/projects/icon-two.png";
import iconthree from "public/images/projects/icon-three.png";
import { useLanguage } from "@/context/LanguageContext";

const SCENES = [abrarioCenaOne, abrarioCenaTwo, abrarioCenaThree];
const GALLERY = [
  abrarioImg01,
  abrarioImg02,
  abrarioImg03,
  abrarioImg04,
  abrarioImg05,
  abrarioImg06,
  abrarioImg07,
  abrarioImg08,
  abrarioImg09,
];

const AbrarioDetailsMain = () => {
  const { t } = useLanguage();

  return (
    <section className="section project-d">
      <div className="container">
        <div className="row gaper">
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.abrario.h1}</h3>
              <p>{t.abrario.p1}</p>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.abrario.h2}</h3>
              <p>{t.abrario.p2}</p>
              <ul>
                {t.abrario.bullets.map((item, idx) => (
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
                          alt={`AbraRio 0${idx + 1}`}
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
                <h5>{t.abrario.metaSegment}</h5>
                <p>{t.abrario.metaSegmentVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconone} alt={t.abrario.metaSegment} />
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.abrario.metaWebsite}</h5>
                <p>
                  <Link
                    href="https://www.abrario.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-1"
                  >
                    abrario.org{" "}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ fontSize: "12px" }}
                    ></i>
                  </Link>
                </p>
              </div>
              <div className="thumb">
                <Link
                  href="https://www.abrario.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AbraRio"
                >
                  <Image src={icontwo} alt={t.abrario.metaWebsite} />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.abrario.metaTech}</h5>
                <p>{t.abrario.metaTechVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconthree} alt={t.abrario.metaTech} />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.abrario.overviewTitle}</h3>
              <p>{t.abrario.overviewP1}</p>
              <p>{t.abrario.overviewP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://www.abrario.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.abrario.visitBtn}{" "}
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
                  {t.abrario.quote}
                </blockquote>
              </div>
              <div className="author">
                <h4>{t.abrario.quoteAuthor}</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.abrario.resultsTitle}</h3>
              <p>{t.abrario.resultsP1}</p>
              <p>{t.abrario.resultsP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://www.abrario.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.abrario.exploreBtn}{" "}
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
                <Image src={img} alt={`AbraRio 0${idx + 1}`} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default AbrarioDetailsMain;
