const Myprofile = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="card bg-base-100 shadow p-6 text-center">
        <img
          src="https://via.placeholder.com/120"
          className="w-24 h-24 rounded-full mx-auto"
          alt="profile"
        />
        <h2 className="text-2xl font-bold mt-4">User Name</h2>
        <p className="text-gray-500">user@email.com</p>
      </div>
    </div>
  );
};

export default Myprofile;
