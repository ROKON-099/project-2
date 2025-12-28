import { Link } from "react-router";

const Home = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <div className="hero min-h-[80vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold">
              Rent Your Perfect Vehicle
            </h1>
            <p className="py-6 text-gray-600">
              Explore cars, bikes, and SUVs at affordable prices.
            </p>
            <Link to="/vehicles" className="btn btn-primary">
              Browse Vehicles
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
