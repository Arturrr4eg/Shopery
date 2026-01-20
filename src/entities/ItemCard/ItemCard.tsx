import cl from './ItemCard.module.css'
import type {ReactNode} from "react";
import {Stars} from "../../shared";

type itemCardProps = {
  favButton?: ReactNode,
  itemTitle?: string,
  itemPrice?: number,
  itemRate?: number,
  addToCartButton?: ReactNode,
  imgUrl?: 'string'

}

export const ItemCard = (props: itemCardProps) => {
  const {
    favButton = 'Meow',
    itemTitle = 'Pomidoro Tomato ahuenno wewewrwerwrwerwerwrwerwerwer',
    itemPrice = 30.99,
    itemRate = 5,
    addToCartButton = <button
      type="button"
    >
      wow
    </button>,
    imgUrl = 'https://i.pinimg.com/736x/81/8a/05/818a0546444de0c587688a3c078225b7.jpg'
  } = props
  return (
    <div className={cl.container}>
      <div className={cl.imgContainer}>
        <img
          className={cl.cardImage}
          src={imgUrl}
          alt=""
          width=""
          height=""
          loading="lazy"
        />
        <div className={cl.favButtonContainer}>
          {favButton}
        </div>
      </div>

      <div className={cl.downContainer}>
        <div className={cl.priceContainer}>
          <p className={cl.itemTitle}>{itemTitle}</p>
          <p className={cl.itemPrice}>${itemPrice} </p>
          <div className={cl.itemRate}>
            <Stars rating={itemRate}/>
          </div>
        </div>
        <div className={cl.buttonContainer}>
          {addToCartButton}
        </div>
      </div>
    </div>
  )
}