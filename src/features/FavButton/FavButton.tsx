import cl from './FavButton.module.css'

import Heart from '/icons/Heart.svg'
import FilledHeart from '/icons/FilledHeart.svg'
import {useState} from "react";


export const FavButton = () => {
  const [isFav, setIsFav] = useState(false)
  return (
    <>
      <div className={cl.wrapper}>
        <button className={cl.button} onClick={() => setIsFav(!isFav)}>
          {isFav ? <img
            src={FilledHeart}
            alt=""
            width=""
            height=""
            loading="lazy"
          /> : <img
            src={Heart}
            alt=""
            width=""
            height=""
            loading="lazy"
          />}

        </button>
      </div>
    </>


  )
}