const Forget = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 shadow w-full max-w-sm p-6">
        <h2 className="text-xl font-bold text-center mb-4">
          Reset Password
        </h2>

        <input className="input input-bordered w-full mb-3" placeholder="Email" />
        <button className="btn btn-primary w-full">
          Send Reset Link
        </button>
      </div>
    </div>
  );
};

export default Forget;
