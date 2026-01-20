import styles from "./FavLink.module.css";
import Heart from '/icons/Heart.svg';
import {Link} from "react-router-dom";

type FavButtonProps = {
  badge?: boolean,
  count?: number,
}

export const FavLink = (props: FavButtonProps) => {
  const {badge, count = 1} = props

  return (
    <div className={styles.wrapper}>
      <Link to={'/fav'} className={styles.button}>
        <img

          src={Heart}
          alt=""
          width=""
          height=""
          loading="lazy"
        />
      </Link>
      {badge && count > 0 && <span className={styles.badge}>{count}</span>}
    </div>
  );
};
