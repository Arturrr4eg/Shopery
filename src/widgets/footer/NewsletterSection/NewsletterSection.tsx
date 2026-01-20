import cl from './NewsletterSection.module.css'
import {Input} from "../../../shared";

export const NewsletterSection = () => {
  return (
    <>
      <div className={cl.mainContainer}>
        <div className={cl.subscribe}>
          <h3>Subscribe our Newsletter</h3>
          <p>Some text here if you want give some bonus information</p>
        </div>
        <div className={cl.inputContainer}>
          <Input type={'email'} placeholder={'Your Email address'} name={'emailInput'} btnRadius={'43px'} leftRadius={false} iIcon={false} btnText={'Subscribe'}/>
        </div>
      </div>
    </>
  )
}