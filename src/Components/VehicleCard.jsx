import { Link } from "react-router";

const VehicleCard = ({ vehicle }) => {
  const { _id, image, name, type, pricePerDay } = vehicle;

  return (
    <div className="card bg-base-100 shadow-md">
      <figure>
        <img
          src={image}
          alt={name}
          className="h-48 w-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Type: {type}</p>
        <p className="font-semibold">
          ${pricePerDay} / day
        </p>

        <div className="card-actions justify-end">
          <Link to={`/vehicle/${_id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
