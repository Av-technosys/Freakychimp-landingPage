import React from "react";
import event from "../assets/event.jpg";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactPopup: React.FC<ContactPopupProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl overflow-hidden relative">
        <div className="flex flex-col md:flex-row">
          {/* Left Side */}
          <div className="bg-black text-white p-8 flex-1">
            <h2 className="text-2xl font-bold mb-4">
              Turning <span className="text-orange-500">moments </span> into
              memories with flawless execution.
            </h2>
            <p className="text-gray-300">
              Crafting experiences that celebrate life’s milestones with
              elegance and impact.
            </p>
            <img src={event} alt="Laptop" className="mt-6" />
          </div>

          {/* Right Side (Form) */}
          <div className="p-8 flex-1">
            <h3 className="text-lg font-semibold mb-4">
              Connect With Our Vendor's Now!
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="border p-3 w-1/2 rounded"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="border p-3 w-1/2 rounded"
                />
              </div>
              <input
                type="tel"
                placeholder="+91"
                className="border p-3 w-full rounded"
              />
              <textarea
                placeholder="Briefly describe your project..."
                className="border p-3 w-full rounded h-24"
              />
              <button
                type="submit"
                className="bg-orange-500 w-full py-3 rounded font-bold hover:bg-orange-600"
              >
                Submit
              </button>
            </form>
            <p className="mt-4 text-sm text-gray-600 text-center">
              In just <strong>10 min</strong> you will get a response
            </p>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-black hover:text-red-500 text-2xl"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ContactPopup;
