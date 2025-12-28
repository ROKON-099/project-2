const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 shadow w-full max-w-sm p-6">
        <h2 className="text-2xl font-bold text-center mb-4">
          Register
        </h2>

        <input className="input input-bordered w-full mb-3" placeholder="Name" />
        <input className="input input-bordered w-full mb-3" placeholder="Email" />
        <input type="password" className="input input-bordered w-full mb-3" placeholder="Password" />

        <button className="btn btn-primary w-full">
          Register
        </button>
      </div>
    </div>
  );
};

export default Register;
