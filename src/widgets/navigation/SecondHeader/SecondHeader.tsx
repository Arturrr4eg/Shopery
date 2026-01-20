import cl from './SecondHeader.module.css'
import logo from '/icons/Logo.svg'
import {Input} from "../../../shared";
import {Link} from "react-router-dom";
import {CartButton, FavLink} from "../../../features";
import icon from "/icons/Search.svg";



export const SecondHeader = () => {
  return (
    <>
      <div className={cl.container}>
        <Link to={'/'} className={cl.logoLink}>
          <img
            className={cl.logoo}
            src={logo}
            alt="logo"
            width=""
            height=""
            loading="lazy"
          />
        </Link>
        <div className={cl.inputContainer}>
          <Input type={'text'} placeholder={'Search'} name={'searchInput'} iconSrc={icon} iIcon iconAlt={'search icon'} btnRadius={'6px'} btnText={'Search'}/>
        </div>
        <div className={cl.secondContainer}>
          <FavLink badge={true}/>
          <div className={cl.separator}></div>
          <CartButton/>
        </div>
      </div>
    </>
  )
}