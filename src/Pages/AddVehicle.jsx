import { useContext, useState } from "react";
import { AuthContext } from "../Provider/Authprovider";

const AddVehicle = () => {
  const { getToken } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const vehicle = {
      vehicleName: form.vehicleName.value,
      coverImage: form.coverImage.value,
      category: form.category.value,
      pricePerDay: Number(form.pricePerDay.value),
      location: form.location.value,
      description: form.description.value,
    };

    try {
      const token = await getToken();

      const res = await fetch("http://localhost:5000/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(vehicle),
      });

      if (!res.ok) {
        throw new Error("Failed to add vehicle");
      }

      form.reset();
      alert("✅ Vehicle added successfully");
    } catch (error) {
      console.error(error);
      alert("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">
        Add New Vehicle
      </h2>

      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow p-6 space-y-4"
      >
        <input
          name="vehicleName"
          className="input input-bordered w-full"
          placeholder="Vehicle Name"
          required
        />

        <input
          name="coverImage"
          className="input input-bordered w-full"
          placeholder="Image URL"
          required
        />

        <input
          name="category"
          className="input input-bordered w-full"
          placeholder="Type (Car / Bike / SUV)"
          required
        />

        <input
          name="pricePerDay"
          type="number"
          className="input input-bordered w-full"
          placeholder="Price Per Day"
          required
        />

        <input
          name="location"
          className="input input-bordered w-full"
          placeholder="Location"
          required
        />

        <textarea
          name="description"
          className="textarea textarea-bordered w-full"
          placeholder="Description"
          required
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Vehicle"}
        </button>
      </form>
    </div>
  );
};

export default AddVehicle;
