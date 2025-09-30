const Register = ({ openLogin }) => {
  return (
    <div>
      <h2 className="text-2-xl font-bold mb-4">Sign Up</h2>
      <form>
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter Name"
            className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter Email"
            className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter Password"
            className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
          />
        </div>

        <div className="mb-4">
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </form>
      <div className="text-center">
        <span className="text-gray-700">Already have an account?</span>
        <button onClick={openLogin} className="text-red-800 cursor-pointer">
          Login
        </button>
      </div>
    </div>
  );
};

export default Register;
