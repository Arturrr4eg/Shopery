import cl from './BannerSection.module.css'
import banner1 from '/banners/Bannar1.jpg'
import banner2 from '/banners/Bannar2.svg'
import banner3 from '/banners/Bannar3.jpg'
import Featured from '/banners/Featured.svg'
import {useRef} from "react";

export const BannerSection = () => {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  // Скролл кнопками
  const scrollByWidth = (dir: number) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollLeft += sliderRef.current.clientWidth * dir;
  };

  return (
    <div className={cl.bannerWrapper}>
      <button className={`${cl.nav} ${cl.prev}`} onClick={() => scrollByWidth(-1)}>←</button>
      <div className={cl.bannerSlider} ref={sliderRef}>
        <div className={cl.bannerInner}>
          <img
            className={cl.bannerInner}
            src={banner1}
            alt=""
            width=""
            height=""
            loading="lazy"
          />
        </div>
        <div className={cl.bannerInner}>
          <img
            className={cl.bannerInner}
            src={banner2}
            alt=""
            width=""
            height=""
            loading="lazy"
          />
        </div>
        <div className={cl.bannerInner}>
          <img
            className={cl.bannerInner}
            src={banner3}
            alt=""
            width=""
            height=""
            loading="lazy"
          />
        </div>
      </div>
      <button className={`${cl.nav} ${cl.next}`} onClick={() => scrollByWidth(1)}>→</button>
      <img
        className={cl.featured}
        src={Featured}
        alt=""
        width=""
        height=""
        loading="lazy"
      />
    </div>
  )
}