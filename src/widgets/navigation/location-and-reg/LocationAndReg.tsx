import cl from './location-and-reg.module.css'
import {Link} from "react-router-dom";

export const LocationAndReg = () => {
  return (
    <div className={cl.container}>
      <a
        title='Наш адрес'
        href="https://www.google.ru/maps/place/Magdalene/@41.8757414,-87.6246558,19z/data=!4m6!3m5!1s0x880e2ca2039a6965:0x7263cfd90c5a8d47!8m2!3d41.8757303!4d-87.623831!16s%2Fg%2F11b6gdkk0d?entry=ttu&g_ep=EgoyMDI1MTEyMC4xIKXMDSoASAFQAw%3D%3D"
        className={cl.locationLink}
        target="_blank"
      >
        Store Location: Lincoln - 344, Illinois, Chicago, USA
      </a>
      <div className={cl.secondContainer}>
        <select
          name="lang"
          id="lang"
          className={cl.languageSelect}
        >
          <option value="Eng">ENG</option>
          <option value="Ru">RU</option>
          <option value="Am">AM</option>
        </select>
        <select
          name="cash"
          id="cash"
          className={cl.cashSelect}
        >
          <option value="usd">USD</option>
          <option value="rub">RUB</option>
          <option value="DR">DR</option>
        </select>
        <div className={cl.thirdContainer}>
          <Link

            to="/reg"
            className={cl.signInLink}
          >
            Sign In
          </Link>
          <p> / </p>
          <Link

            to="/reg"
            className={cl.signUpLink}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}