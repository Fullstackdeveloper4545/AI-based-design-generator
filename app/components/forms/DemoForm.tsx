"use client";
import { BASE_URL } from "@/app/constants/baseUrl";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyName: string;
  companySize: string;
  jobTitle: string;
};

export default function DemoForm({
  closeDemoForm,
  isDemoFormOpen,
}: {
  closeDemoForm: () => void;
  isDemoFormOpen: boolean;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>();

  const modalRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState<"success" | "error" | null>(
    null
  );
  const [showAlert, setShowAlert] = useState(false);
  const [animateOut, setAnimateOut] = useState(false);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${BASE_URL}/requestdemo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus("success");
      } else {
        setFormStatus("error");
        console.error("Failed to submit form:", response.statusText);
      }
      setShowAlert(true);
    } catch (error) {
      setFormStatus("error");
      setShowAlert(true);
      console.error("Failed to submit form:", error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        closeDemoForm();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [closeDemoForm]);

  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        setAnimateOut(true);
        setTimeout(() => {
          setShowAlert(false);
          setAnimateOut(false);
        }, 300); // Duration of the fade-out animation
      }, 3000); // Duration to show the message
      return () => clearTimeout(timer);
    }
  }, [showAlert]);

  return (
    <>
      <AnimatePresence>
        {isDemoFormOpen && (
          <motion.div
            className="fixed inset-0 bg-slate-500 bg-opacity-30 flex justify-center items-start z-50 w-full"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div
              ref={modalRef}
              className="relative bg-white rounded-lg shadow-lg w-full max-w-lg max-h-[90vh] mt-20 overflow-y-auto"
            >
              <button
                onClick={closeDemoForm}
                className="absolute top-4 right-4 text-xl text-gray-500 hover:text-gray-800 z-10 w-6 h-6 rounded-lg bg-white"
              >
                ×
              </button>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-[#DCF2FF] py-8 px-8 sm:px-16 rounded-lg w-full flex flex-col"
              >
                <h2 className="text-lg font-bold mb-4 text-[#002699]">
                  About you
                </h2>

                <div className="mb-4">
                  <label className="block text-gray-700">First name</label>
                  <input
                    type="text"
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="Cooper"
                  />
                  {errors.firstName && (
                    <span className="text-red-500 text-sm">
                      {errors.firstName.message}
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700">Last name</label>
                  <input
                    type="text"
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="Trooper"
                  />
                  {errors.lastName && (
                    <span className="text-red-500 text-sm">
                      {errors.lastName.message}
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700">Phone Number</label>
                  <PhoneInput
                    country={"us"}
                    inputProps={{
                      name: "Phone Number",
                      required: true,
                    }}
                    onChange={(phone) => setValue("phone", phone)}
                    containerClass="w-full text-black"
                    // inputClass="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    inputStyle={{
                      width: "100%",
                      height: "42px",
                      border: "none",
                    }}
                    defaultErrorMessage="Phone number is required"
                  />
                  {errors.phone && (
                    <span className="text-red-500 text-sm">
                      Phone number is required
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700">Business Email</label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                        message: "Invalid email format",
                      },
                    })}
                    className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="BestCompanyEmail@mail.com"
                  />
                  {errors.email && (
                    <span className="text-red-500 text-sm">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold mt-8 mb-4 text-[#002699]">
                  About your company
                </h2>

                <div className="mb-4">
                  <label className="block text-gray-700">
                    Company (project) name
                  </label>
                  <input
                    type="text"
                    {...register("companyName", {
                      required: "Company name is required",
                    })}
                    className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="BestCompanyEver"
                  />
                  {errors.companyName && (
                    <span className="text-red-500 text-sm">
                      {errors.companyName.message}
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700">Company size</label>
                  <select
                    {...register("companySize", {
                      required: "Please select a size",
                    })}
                    className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  >
                    <option value="" className="text-gray-700" disabled>
                      Select size
                    </option>
                    <option value="Freelancer">Freelancer</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                  {errors.companySize && (
                    <span className="text-red-500 text-sm">
                      {errors.companySize.message}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold mt-8 mb-4 text-[#002699]">
                  Job title
                </h2>
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-32 w-full">
                  <div className="flex flex-col gap-y-4 text-black">
                    {["Student", "Entrepreneur", "Director"].map((title) => (
                      <label
                        key={title}
                        className="flex items-center space-x-2 w-full justify-start"
                      >
                        <input
                          type="radio"
                          value={title}
                          {...register("jobTitle", {
                            required: "Job title is required",
                          })}
                          className="appearance-none rounded-full checked:bg-blue-600 h-6 w-6 bg-white"
                        />
                        <p className="text-gray-700">{title}</p>
                      </label>
                    ))}
                  </div>
                  <div className="flex flex-col gap-y-4 text-black">
                    {["Manager", "C-level", "Other"].map((title) => (
                      <label
                        key={title}
                        className="flex items-center space-x-2 w-full justify-start"
                      >
                        <input
                          type="radio"
                          value={title}
                          {...register("jobTitle", {
                            required: "Job title is required",
                          })}
                          className="appearance-none rounded-full checked:bg-blue-600 h-6 w-6 bg-white"
                        />
                        <p className="text-gray-700">{title}</p>
                      </label>
                    ))}
                  </div>
                </div>
                {errors.jobTitle && (
                  <span className="text-red-500 text-sm block mt-2">
                    {errors.jobTitle.message}
                  </span>
                )}

                <button
                  type="submit"
                  className="mt-12 mb-8 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
                >
                  Submit
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {showAlert && (
        <div
          style={{ width: "300px", height: "200px" }}
          className={`popup-message ${
            animateOut ? "fade-out" : "fade-in"
          } text-black flex flex-col justify-center items-center gap-5 fixed bottom-4 right-1 transform -translate-x-1/2 p-4 rounded-lg shadow-lg bg-white z-50`}
        >
          <Image
            src="/images/logo AIX.png"
            alt="Junzi Logo"
            width={100}
            height={100}
          />
          <p style={{ color: "black" }}>
            {formStatus === "success"
              ? "Form submitted successfully!"
              : "Error submitting form."}
          </p>
        </div>
      )}
    </>
  );
}
