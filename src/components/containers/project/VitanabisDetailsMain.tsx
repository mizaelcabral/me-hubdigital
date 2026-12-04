import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import vitanabisCenaOne from "public/images/projects/projeto-vitanabis/VITANABIS-CENA-01.png";
import vitanabisCenaTwo from "public/images/projects/projeto-vitanabis/VITANABIS-CENA-02.png";
import vitanabisCenaThree from "public/images/projects/projeto-vitanabis/VITANABIS-CENA-03.png";
import vitanabisImg01 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-01.png";
import vitanabisImg02 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-02.png";
import vitanabisImg03 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-03.png";
import vitanabisImg04 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-04.png";
import vitanabisImg05 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-05.png";
import vitanabisImg06 from "public/images/projects/projeto-vitanabis/PROJETO-VITANABIS-ID-IMAGE-06.png";
import iconone from "public/images/projects/icon-one.png";
import icontwo from "public/images/projects/icon-two.png";
import iconthree from "public/images/projects/icon-three.png";
import { useLanguage } from "@/context/LanguageContext";

const SCENES = [vitanabisCenaOne, vitanabisCenaTwo, vitanabisCenaThree];
const GALLERY = [
  vitanabisImg01,
  vitanabisImg02,
  vitanabisImg03,
  vitanabisImg04,
  vitanabisImg05,
  vitanabisImg06,
  vitanabisImg01,
  vitanabisImg02,
  vitanabisImg03,
  vitanabisImg04,
  vitanabisImg05,
  vitanabisImg06,
];

const VitanabisDetailsMain = () => {
  const { t } = useLanguage();

  return (
    <section className="section project-d">
      <div className="container">
        <div className="row gaper">
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.vitanabis.h1}</h3>
              <p>{t.vitanabis.p1}</p>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="project-d-group">
              <h3 className="light-title-lg">{t.vitanabis.h2}</h3>
              <p>{t.vitanabis.p2}</p>
              <ul>
                {t.vitanabis.bullets.map((item, idx) => (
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
                          alt={`Vitanabis 0${idx + 1}`}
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
                <h5>{t.vitanabis.metaSegment}</h5>
                <p>{t.vitanabis.metaSegmentVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconone} alt={t.vitanabis.metaSegment} />
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.vitanabis.metaWebsite}</h5>
                <p>
                  <Link
                    href="https://vitanabis.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-1"
                  >
                    vitanabis.com{" "}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ fontSize: "12px" }}
                    ></i>
                  </Link>
                </p>
              </div>
              <div className="thumb">
                <Link
                  href="https://vitanabis.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vitanabis"
                >
                  <Image src={icontwo} alt={t.vitanabis.metaWebsite} />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-4">
            <div className="project-d-o__single fade-top">
              <div className="content">
                <h5>{t.vitanabis.metaTech}</h5>
                <p>{t.vitanabis.metaTechVal}</p>
              </div>
              <div className="thumb">
                <Image src={iconthree} alt={t.vitanabis.metaTech} />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.vitanabis.overviewTitle}</h3>
              <p>{t.vitanabis.overviewP1}</p>
              <p>{t.vitanabis.overviewP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://vitanabis.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.vitanabis.visitBtn}{" "}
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
                  {t.vitanabis.quote}
                </blockquote>
              </div>
              <div className="author">
                <h4>{t.vitanabis.quoteAuthor}</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="details-group text-start section__content-cta">
              <h3 className="light-title-lg">{t.vitanabis.resultsTitle}</h3>
              <p>{t.vitanabis.resultsP1}</p>
              <p>{t.vitanabis.resultsP2}</p>
              <div className="btn-wrapper mt-4">
                <Link
                  href="https://vitanabis.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {t.vitanabis.exploreBtn}{" "}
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
                  alt={`Vitanabis 0${(idx % 6) + 1}`}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default VitanabisDetailsMain;
