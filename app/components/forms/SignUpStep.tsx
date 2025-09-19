import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useUserStore } from "../../store/userStore";
import { BASE_URL } from "@/app/constants/baseUrl";



interface SignUpFormInputs {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
}

export default function SignUpStep(): JSX.Element {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [_loading, setLoading] = useState<boolean>(false); // Loading state

  const router = useRouter();
  const { setUser } = useUserStore();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<SignUpFormInputs>();

  const onSubmit: SubmitHandler<SignUpFormInputs> = async (data) => {
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const response = await fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage("Sign-up successful! Redirecting...");
        console.log(result);

        setUser({
          id: result.user._id,
          name: result.user.name,
          email: result.user.email,
          token: result.token,
        });

        setTimeout(() => {
          router.push("/workspace");
        }, 2000);
      } else {
        setErrorMessage(
          result.message || "An error occurred. Please try again."
        );
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center md:flex-row">


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-sm space-y-4"
        >


          <p className="text-sm text-gray-500 mb-2 text-center">
            Now creat your new account
          </p>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#5C5C5C]"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              {...register("email", { required: "Email is required" })}
              className="text-black h-12 mt-1 mb-2 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#5C5C5C]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password", { required: "Password is required" })}
              className="text-black h-12 mt-1 mb-2 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-[#5C5C5C]"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match",
              })}
              className="text-black h-12 mt-1 mb-2 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {errorMessage && (
            <div className="text-red-500 text-sm text-center">
              {errorMessage}
            </div>
          )}
          {successMessage && (
            <div className="text-green-500 text-sm text-center">
              {successMessage}
            </div>
          )}


        </form>

    </div>
  );
}

