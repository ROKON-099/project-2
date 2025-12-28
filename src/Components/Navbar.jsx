import { Link, NavLink } from "react-router";

const Navbar = ({ user, handleLogout }) => {
  const navLinks = (
    <>
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/vehicles">All Vehicles</NavLink></li>
      <li><NavLink to="/add-vehicle">Add Vehicle</NavLink></li>
      <li><NavLink to="/my-vehicles">My Vehicles</NavLink></li>
      <li><NavLink to="/my-bookings">My Bookings</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      {/* Left */}
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            ☰
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
          >
            {navLinks}
          </ul>
        </div>
        <Link to="/" className="text-xl font-bold">
          VehicleHub
        </Link>
      </div>

      {/* Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navLinks}
        </ul>
      </div>

      {/* Right */}
      <div className="navbar-end gap-3">
        {!user ? (
          <>
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="btn btn-ghost">
              My Profile
            </Link>

            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img
                    src={user.photoURL}
                    alt="user avatar"
                  />
                </div>
              </label>

              <ul
                tabIndex={0}
                className="menu dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li className="px-4 py-2 font-semibold cursor-default">
                  {user.displayName}
                </li>
                <li>
                  <button onClick={handleLogout} className="text-red-500">
                    LogOut
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
