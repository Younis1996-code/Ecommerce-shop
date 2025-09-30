const Login = ({ openSignUp }) => {
  return (
    <div>
      <h2 className="text-2-xl font-bold mb-4">Login</h2>
      <form>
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

        <div className="mb-4 flex items-center justify-between">
          <label
            htmlFor="rem"
            className="inline-flex items-center cursor-pointer"
          >
            <input
              type="checkbox"
              id="rem"
              className="form-checkbox cursor-pointer"
            />
            <span className="ml-2 text-gray-700">Remeber Me</span>
          </label>
          <a href="#" className="text-red-800">
            Forgot Password?
          </a>
        </div>

        <div className="mb-4">
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 cursor-pointer"
          >
            Login
          </button>
        </div>
      </form>
      <div className="text-center">
        <span className="text-gray-700">Don't have an account?</span>
        <button onClick={openSignUp} className="text-red-800 cursor-pointer">
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Login;
