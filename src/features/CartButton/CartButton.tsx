import styles from "./CartButton.module.css";
import Bag from '/icons/Bag.svg'
import {Link} from "react-router-dom";

// type CartButtonProps = {
//   count: number,
//   total: number,
// }

// v argumenti props:CartButtonProps

export const CartButton = () => {
  const count = 1;
  const total = 24.59;//potom ubrat
  return (
    <div className={styles.container}>
      {/* Левая часть — кнопка и бейдж */}
      <div className={styles.wrapper}>
        <Link to={'/cart'} className={styles.button}>
          <img

            src={Bag}
            alt=""
            width=""
            height=""
            loading="lazy"
          />
        </Link>
        {count > 0 && <span className={styles.badge}>{count}</span>}
      </div>

      {/* Правая часть — текст и сумма */}
      <div className={styles.info}>
        <div className={styles.title}>Shopping cart:</div>
        <div className={styles.total}>${total.toFixed(2)}</div>
      </div>
    </div>
  );
};