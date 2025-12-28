import VehicleCard from "../Components/VehicleCard";

const AllVehicles = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        All Vehicles
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Map vehicles here */}
        {/* <VehicleCard vehicle={vehicle} /> */}
      </div>
    </div>
  );
};

export default AllVehicles;
