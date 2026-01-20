import cl from './Input.module.css'

type inputProps = {
  type: string,
  placeholder: string,
  name: string,
  iIcon?: boolean,
  iconAlt?: string,
  iconSrc?: string,
  btnRadius?: string | number,
  leftRadius?: boolean,
  btnText: string,
}

export const Input = (props: inputProps) => {
  const {type, placeholder, name, iIcon, iconAlt, iconSrc, btnRadius, leftRadius, btnText} = props
  return (
    <div className={cl.container}>
      {iIcon && <img
        className={cl.icon}
        src={iconSrc}
        alt={iconAlt}
        width=""
        height=""
        loading="lazy"
      />}
      <input type={type} placeholder={placeholder} name={name} className={cl.searchInput}
       style={{
         ...(!leftRadius && {
           borderTopLeftRadius: btnRadius,
           borderBottomLeftRadius: btnRadius,
         }),
       }}
      />
      <button
        className={cl.searchButton}
        type="submit"
        style={{
          borderTopRightRadius: btnRadius,
          borderBottomRightRadius: btnRadius,
          ...(leftRadius && {
            borderTopLeftRadius: btnRadius,
            borderBottomLeftRadius: btnRadius,
          }),
        }}
      >
        {btnText}
      </button>
    </div>
  )
}