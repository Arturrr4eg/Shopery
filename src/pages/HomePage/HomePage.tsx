import {BannerSection} from "../../shared";
import {ItemCard} from "../../entities";
import cl from './HomePage.module.css'
import {FavButton} from "../../features";
import {AddToCartButton} from "../../features";

export const HomePage = () => {
  return (
    <>
      <BannerSection></BannerSection>
      <div className={cl.featuredProductsTitleLine}>
        <h3 className={cl.featuredProductsTitle}>Featured Products</h3>
        <div className={cl.line}></div>
      </div>
      <div className={cl.featuredProductsContainer}>
        <ItemCard favButton={<FavButton/>} addToCartButton={<AddToCartButton/>}/>
        <ItemCard itemTitle={'brusnika'} favButton={<FavButton/>} addToCartButton={<AddToCartButton/>}/>
        <ItemCard itemTitle={'sdfdsfdffsdsfdfsfsdfdsf'} favButton={<FavButton/>} addToCartButton={<AddToCartButton/>}/>
        <ItemCard favButton={<FavButton/>} addToCartButton={<AddToCartButton/>}/>
        <ItemCard favButton={<FavButton/>} addToCartButton={<AddToCartButton/>}/>
      </div>
    </>
  )
}