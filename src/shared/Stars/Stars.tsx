import StarYES from '/icons/StarYES.svg'
import StarNO from '/icons/StarNO.svg'

type StarsProps = {
  rating: number;
};

export const Stars = ({ rating }: StarsProps) => {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {[...Array(5)].map((_, i) => (
        <img
          key={i}
          src={i < rating ? StarYES : StarNO}
          width={18}
          height={18}
          alt="star"
        />
      ))}
    </div>
  );
};