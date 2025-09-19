import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useUserStore } from "../../store/userStore";
import { BASE_URL } from "@/app/constants/baseUrl";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { CredentialResponse } from "@react-oauth/google";
import useLocalStorage from "@/app/hooks/useLocalStorage";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface SignUpFormInputs {
	email: string;
	password: string;
	confirmPassword: string;
	name: string;
}

export default function SignUpForm(): JSX.Element {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(false); 
	const [phoneMsg, setPhoneMsg] = useState<string | null>(null);

	const router = useRouter();
	const { setUser } = useUserStore();

	const [storedValue] = useLocalStorage("formData");
	let onboardingData = {};
	//remove the ranges from the stored data, it is not neccessary to store in the backend
	if (storedValue) {
		onboardingData = {
			...storedValue,
			companySize: "50 - 250",
			deadline: "12 - 24 months",
			budget: "$25000 to $50000",
		};
	}

	const {
		register,
		handleSubmit,
		getValues,
		setValue,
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
				body: JSON.stringify({ ...data, ...onboardingData }),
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
					category: result.user.category,
					clientRole: result.user.clientRole,
					companySize: result.user.companySize,
					budget: result.user.budget,
				});

				setTimeout(() => {
					router.push("/workspace");
				}, 2000);
			} else {
				setErrorMessage(result.message || "An error occurred. Please try again.");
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

	const handleGoogleSignup = (response: CredentialResponse) => {
		const { credential } = response;
		if (credential) {
			fetch(`${BASE_URL}/auth/google/token`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ id_token: credential, ...onboardingData }),
			})
				.then((res) => res.json())
				.then((data) => {
					setUser({
						id: data.user._id,
						name: data.user.name,
						email: data.user.email,
						token: data.token,
						category: data.user.category,
						clientRole: data.user.clientRole,
						companySize: data.user.companySize,
						budget: data.user.budget,
					});
					router.push("/workspace");
				})
				.catch((err) => {
					setErrorMessage("Google login failed.");
					console.error("Google login error:", err);
				});
		}
	};

	return (
    <div className="flex flex-col h-screen md:flex-row">
      <div className="flex flex-col justify-center items-center bg-[#384696] text-white p-6 md:basis-1/2 md:p-0">
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold mb-4 md:text-2xl">
            Let’s get started! Create your account to begin.
          </h1>
          <Junzi />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center bg-white p-6 md:basis-1/2">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-sm space-y-4"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6 md:text-2xl text-center">
            Sign up for a new account{" "}
          </h2>

          {/* <div>
            <div className="flex flex-col items-center gap-4 justify-center">
              <GoogleOAuthProvider clientId="268834977332-7hlgvmmp30mg8slsitd67dmnm818odtl.apps.googleusercontent.com">
                <GoogleLogin
                  onSuccess={handleGoogleSignup}
                  onError={() => console.log("Signup Failed")}
                />
              </GoogleOAuthProvider>
            </div>
          </div> */}

          <div className="my-4">
            <hr className="border-gray-300" />
          </div>

          {/* <p className="text-sm text-gray-500 mb-2 text-center">
            Sign up for a new account
          </p> */}
          {/* <div>
						<label htmlFor="name" className="block text-sm font-medium text-[#5C5C5C]">
							Name
						</label>
						<input
							id="name"
							type="name"
							{...register("name", { required: "Name is required" })}
							className="text-black h-12 mt-1 mb-2 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
						/>
						{errors.name && (
							<p className="text-sm text-red-600">{errors.name.message}</p>
						)}
					</div> */}
          <div className="">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#5C5C5C]"
            >
              Phone Number{" "}
            </label>
            <PhoneInput
              country={"us"}
              value={getValues.name}
              onChange={(phone) => {
                const cleanedPhone = phone.replace(/\D/g, "");
                if (cleanedPhone.length === 10) {
                  setValue("name", phone);
                  setPhoneMsg(null);
                } else {
                  setPhoneMsg(
                    "Phone number must be appropriate and contain 11 digits."
                  );
                }
              }}
              // onChange={(phone) => setValue("name", phone)}
              inputStyle={{
                width: "100%",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                color: "black",
              }}
              dropdownStyle={{
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                color: "black",
              }}
            />
            {phoneMsg && <p className="text-sm text-red-600">{phoneMsg}</p>}
          </div>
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#384696] text-white py-2 rounded-lg hover:bg-blue-600"
          >
            {loading ? <span>Loading...</span> : "Sign Up"}
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{"  "}
            <a href="/signin" className="text-[#384696] hover:underline">
              Sign in
            </a>
          </p>
        </form>
      </div>

      <div className="h-[200px] bg-[#384696] md:basis-[10%] md:h-full"></div>
    </div>
  );
}


function Junzi() {
  return (
    <svg
      width="500"
      height="500"
      viewBox="0 0 666 715"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
	  className="hidden sm:block"
    >
      <path
        d="M665.551 386.155C665.551 424.489 665.697 462.822 665.551 501.155C664.967 593.271 625.391 649.241 536.309 682.619C438.61 719.349 337.114 718.62 235.181 708.126C177.35 702.15 122.44 685.971 74.102 652.739C29.7068 622.277 5.61072 580.591 2.39791 527.682C1.22962 508.005 2.39792 489.058 28.9766 486.142C54.8251 483.373 65.7779 496.928 67.0922 520.54C69.4288 566.89 97.614 595.312 137.482 615.572C174.721 634.374 215.174 642.391 256.356 646.18C333.317 653.468 409.841 652.885 485.05 632.479C571.211 609.159 601.149 570.242 600.857 483.519C600.711 404.083 600.711 131.378 600.857 51.9417C600.857 21.7707 611.372 7.48681 633.423 9.0901C660.878 11.1307 666.281 29.4956 665.989 52.6705C665.259 99.4575 665.697 339.368 665.697 386.01L665.551 386.155Z"
        fill="#586DE1"
      />
      <path
        d="M335.618 0.187259C430.688 0.187259 525.758 0.187259 620.974 0.187259C639.667 0.187259 658.36 0.624517 663.909 24.3824C669.605 49.1605 656.023 66.068 627.692 66.3595C549.854 66.7968 472.017 67.3798 394.325 66.068C372.42 65.6307 293.268 65.485 269.902 66.068C194.109 67.6713 118.169 66.7968 42.2303 66.5052C25.5821 66.5052 8.93394 65.485 2.94643 45.2252C-4.50145 20.0098 7.61962 2.08206 36.2428 0.916027C72.606 -0.687265 109.261 0.333012 145.77 0.187259C209.15 0.187259 272.53 0.187259 335.91 0.187259H335.618Z"
        fill="#586DE1"
      />
      <path
        d="M66.9486 185.45C66.9486 237.776 66.9486 290.247 66.9486 342.573C66.9486 352.922 66.5105 363.124 42.7065 366.185C17.8802 369.392 0.939942 361.813 0.647868 346.217C0.209757 303.365 -0.374383 260.514 0.939948 217.662C1.37806 205.564 1.5241 161.984 0.939948 149.158C-0.666457 107.326 0.209754 65.6408 0.501828 23.8095C0.501828 14.627 1.5241 5.44449 21.8232 2.09215C47.0876 -1.98896 65.0501 4.71572 66.2184 20.4571C67.8248 40.5712 66.8026 60.6852 66.9486 80.7992C66.9486 115.78 66.9486 150.615 66.9486 185.596V185.45Z"
        fill="#586DE1"
      />
      <path
        d="M132.622 306.864C132.914 329.018 147.225 343.156 168.839 342.865C188.992 342.573 203.595 327.123 203.303 305.989C203.011 285.584 187.677 270.279 167.378 270.425C147.079 270.425 132.329 286.021 132.622 306.864ZM113.637 308.467C112.468 277.713 135.25 253.226 166.502 252.206C189.868 251.477 221.12 268.53 221.704 306.135C222.142 335.286 199.798 360.21 170.591 361.521C146.057 362.687 112.468 343.885 113.637 308.467Z"
        fill="#586DE1"
      />
      <path
        d="M182.106 336.576C199.688 336.576 213.942 322.35 213.942 304.802C213.942 287.253 199.688 273.027 182.106 273.027C164.523 273.027 150.27 287.253 150.27 304.802C150.27 322.35 164.523 336.576 182.106 336.576Z"
        fill="#586DE1"
      />
      <path
        d="M488.567 306.856C488.859 329.01 503.171 343.149 524.784 342.857C544.937 342.566 559.541 327.116 559.249 305.981C558.957 285.576 543.623 270.272 523.324 270.417C503.024 270.417 488.275 286.013 488.567 306.856ZM469.582 308.459C468.414 277.705 491.196 253.218 522.447 252.198C545.813 251.469 577.065 268.523 577.649 306.127C578.087 335.278 555.744 360.202 526.536 361.514C502.002 362.68 468.414 343.877 469.582 308.459Z"
        fill="#586DE1"
      />
      <path
        d="M538.049 338.619C555.631 338.619 569.885 324.393 569.885 306.845C569.885 289.296 555.631 275.07 538.049 275.07C520.466 275.07 506.213 289.296 506.213 306.845C506.213 324.393 520.466 338.619 538.049 338.619Z"
        fill="#586DE1"
      />
    </svg>
  );
}
