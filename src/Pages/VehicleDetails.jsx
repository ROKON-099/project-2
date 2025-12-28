const VehicleDetails = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-6">
        <img
          src="https://via.placeholder.com/500"
          className="rounded-lg w-full"
          alt="vehicle"
        />

        <div>
          <h2 className="text-3xl font-bold mb-2">Vehicle Name</h2>
          <p className="text-gray-600 mb-4">
            Comfortable and well-maintained vehicle.
          </p>
          <p className="font-semibold mb-4">$50 / day</p>
          <button className="btn btn-primary">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
