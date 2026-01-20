import cl from './ThirdHeader.module.css'
import Phone from '/icons/Phone.svg'
import {Link} from "react-router-dom";
import {useState} from "react";

export const ThirdHeader = () => {
  const [isOpen, setIsOpen] = useState(false)
  const handleBurgerButtonClick = (isOpen: boolean) => {
    setIsOpen(!isOpen)
    console.log(isOpen)
  }

  return (
    <div className={cl.mainContainer}>
      <ul className={`${cl.navList} ${isOpen && cl.isOpen}`}>
        <li className={cl.navItem}><Link to={'/'}>Home</Link></li>
        <li className={cl.navItem}><Link to={'/'}>Shop</Link></li>
        <li className={cl.navItem}><Link to={'/'}>Pages</Link></li>
        <li className={cl.navItem}><Link to={'/'}>Blog</Link></li>
        <li className={cl.navItem}><Link to={'/'}>About Us</Link></li>
        <li className={cl.navItem}><Link to={'/'}>Contact Us</Link></li>
      </ul>
      <div className={cl.secondContainer}>
        <img
          src={Phone}
          alt=""
          width=""
          height=""
          loading="lazy"
        />
        <p className={cl.phone}>(219) 555-0114</p>
      </div>
      <div className={cl.thirdContainer}>
        <button
          onClick={() => handleBurgerButtonClick(isOpen)}
          type="button"
          className={cl.burgerBtn}
        >
        </button>
      </div>
    </div>
  )
}