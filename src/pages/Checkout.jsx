import React, { useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Checkout = ({ setOrder }) => {
  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(false);
  const [paymentToggle, setPaymentToggle] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    zip: "",
  });
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);

  const handleOrder = () => {
    const newOrder = {
      products: cart.products,
      orderNumber: "12344",
      shippingInformation: shippingInfo,
      totalPrice: cart.totalPrice,
    };
    setOrder(newOrder);
    navigate("/order-confirmation");
  };

  return (
    <div className="container mx-auto py-8 min-h-150 px-4 md:px-16 lg:px-24">
      <h3 className="text-2xl font-semibold mb-4">CHECKOUT</h3>
      <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
        <div className="md:w-2/3">
          <div className="border border-gray-100 p-2 mb-6">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setBillingToggle(!billingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">
                Billing Information
              </h3>
              {billingToggle ? <FaAngleDown /> : <FaAngleUp />}
            </div>
            <div className={`space-y-4 ${billingToggle ? "" : "hidden"}`}>
              <div>
                <label htmlFor="name" className="block text-gray-700">
                  Name
                </label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                  type="text"
                  placeholder="Enter Name"
                  name="name"
                  id="name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  name="email"
                  id="email"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700">
                  Phone
                </label>
                <input
                  type="text"
                  placeholder="Enter Phone #"
                  name="phone"
                  id="phone"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border border-gray-100 p-2 mb-6">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setShippingToggle(!shippingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">
                Shipping Information
              </h3>
              {shippingToggle ? <FaAngleDown /> : <FaAngleUp />}
            </div>
            <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
              <div>
                <label htmlFor="address" className="block text-gray-700">
                  Address
                </label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                  type="text"
                  placeholder="Enter Address"
                  name="address"
                  id="address"
                  onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      address: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-gray-700">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Enter City"
                  name="city"
                  id="city"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                  onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      city: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="zcode" className="block text-gray-700">
                  Zip Code
                </label>
                <input
                  type="text"
                  placeholder="Enter Zip Code"
                  name="zcode"
                  id="zcode"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
                  onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      zip: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="border border-gray-100 p-2 mb-6">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setPaymentToggle(!paymentToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
              {paymentToggle ? <FaAngleDown /> : <FaAngleUp />}
            </div>
            <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
              <div className="flex items-center mb-2">
                <input
                  className="cursor-pointer"
                  type="radio"
                  name="payment"
                  id="payment"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <label
                  htmlFor="payment"
                  className="block cursor-pointer text-gray-700 ml-2"
                >
                  Cash On Delivery
                </label>
              </div>

              <div className="flex items-center mb-2">
                <input
                  className="cursor-pointer"
                  type="radio"
                  name="payment"
                  id="dc"
                  checked={paymentMethod === "dc"}
                  onChange={() => setPaymentMethod("dc")}
                />
                <label
                  htmlFor="dc"
                  className="block cursor-pointer text-gray-700 ml-2"
                >
                  Debit Card
                </label>
              </div>
              {paymentMethod === "dc" && (
                <div className="bg-gray-100 p-4 rounded-lg mb-4">
                  <h3 className="text-xl font-semibold mb-4">
                    Debit Card Information
                  </h3>
                  <div className="mb-4">
                    <label
                      htmlFor="nmber"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Card Number
                    </label>
                    <input
                      type="text"
                      id="nmber"
                      name="nmber"
                      placeholder="Enter card number"
                      className="border border-gray-300 p-2 w-full rounded focus:outline-none"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="holder"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Card Holder Name
                    </label>
                    <input
                      type="text"
                      id="holder"
                      name="holder"
                      placeholder="Enter card holder name"
                      className="border border-gray-300 p-2 w-full rounded focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex justify-between mb-4">
                    <div className="w-1/2 mr-2">
                      <label
                        htmlFor="expire"
                        className="block text-gray-700 font-semibold mb-2"
                      >
                        Expire Date
                      </label>
                      <input
                        type="text"
                        id="expire"
                        name="expire"
                        placeholder="MM/YY"
                        className="border border-gray-300 p-2 w-full rounded focus:outline-none"
                        required
                      />
                    </div>
                    <div className="w-1/2 ml-2">
                      <label
                        className="block text-gray-700 font-semibold mb-2"
                        htmlFor="cvv"
                      >
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        placeholder="CVV"
                        className="border border-gray-300 p-2 w-full rounded focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border border-gray-300">
          <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
          <div className="space-y-4">
            {cart.products.map((product) => (
              <div key={product.id} className="flex justify-between">
                <div className="flex items-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-contain rounded"
                  />
                  <div className="ml-4">
                    <h4 className="text-md font-semibold">{product.name}</h4>
                    <p className="text-gray-600">
                      ${product.price} x {product.quantity}
                    </p>
                  </div>
                </div>
                <div className="text-gray-800">
                  ${product.price * product.quantity}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-gray-300 pt-4">
            <div className="flex justify-between">
              <span>Total Price:</span>
              <span className="font-semibold">
                ${cart.totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
          <button
            onClick={handleOrder}
            className="w-full bg-red-600 text-white py-2 mt-6 hover:bg-red-800"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
