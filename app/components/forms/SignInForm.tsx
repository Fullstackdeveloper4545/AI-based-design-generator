import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useUserStore } from "../../store/userStore";
import { BASE_URL } from "@/app/constants/baseUrl";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { CredentialResponse } from "@react-oauth/google";
import useLocalStorage from "@/app/hooks/useLocalStorage";

interface SignInFormInputs {
	email: string;
	password: string;
}

interface ResetPasswordFormInputs {
	email: string;
}

export default function SignInForm(): JSX.Element {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [forgotPasswordMode, setForgotPasswordMode] = useState<boolean>(false);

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

	const router = useRouter();
	const { setUser, user } = useUserStore();

	if (user) {
		router.push("/workspace");
	}

	const {
		register: registerSignIn,
		handleSubmit: handleSubmitSignIn,
		formState: { errors: errorsSignIn },
	} = useForm<SignInFormInputs>();

	const {
		register: registerResetPassword,
		handleSubmit: handleSubmitResetPassword,
		formState: { errors: errorsResetPassword },
	} = useForm<ResetPasswordFormInputs>();

	const onSubmitSignIn: SubmitHandler<SignInFormInputs> = async (data) => {
		setLoading(true);
		setErrorMessage(null);
		setSuccessMessage(null);
		try {
			const response = await fetch(`${BASE_URL}/auth/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			const result = await response.json();

			if (response.ok) {
				setSuccessMessage("Logging in...");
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
				}, 1000);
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

	const handleGoogleLogin = (response: CredentialResponse) => {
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

	const onSubmitResetPassword: SubmitHandler<ResetPasswordFormInputs> = async (data) => {
		setLoading(true);
		setErrorMessage(null);
		setSuccessMessage(null);
		try {
			const response = await fetch(`${BASE_URL}/auth/reset-password`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			const result = await response.json();

			if (response.ok) {
				setSuccessMessage("Password reset instructions sent to your email.");
			} else {
				setErrorMessage(result.message);
			}
		} catch (error) {
			console.error(error);
			setErrorMessage("An error occurred. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex flex-col h-screen md:flex-row">
			<div className="flex flex-col justify-center items-center bg-[#384696] text-white p-6 md:basis-1/2 md:p-0">
				<div className="flex flex-col items-center">
					<h1 className="text-lg font-bold mb-4 md:text-2xl">
						Let’s get started! Sign in and we can continue.
					</h1>
					<Junzi />
				</div>
			</div>

			<div className="flex flex-col justify-center items-center bg-white p-6 md:basis-1/2">
				{forgotPasswordMode ? (
					<form
						onSubmit={handleSubmitResetPassword(onSubmitResetPassword)}
						className="w-full max-w-sm space-y-4"
					>
						<h2 className="text-xl font-bold text-gray-800 mb-6 md:text-2xl text-center">
							Reset Your Password
						</h2>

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
								{...registerResetPassword("email", {
									required: "Email is required",
								})}
								className="text-black h-12 mt-1 mb-10 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
							/>
							{errorsResetPassword.email && (
								<p className="text-sm text-red-600">
									{errorsResetPassword.email.message}
								</p>
							)}
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full bg-[#384696] text-white py-2 rounded-lg hover:bg-blue-600"
						>
							Reset
						</button>

						<p className="text-center text-sm text-gray-500 mt-4">
							Back to {"  "}
							<a
								href="#"
								onClick={() => setForgotPasswordMode(false)}
								className="text-[#384696] hover:underline"
							>
								Sign In
							</a>
						</p>
					</form>
				) : (
					<form
						onSubmit={handleSubmitSignIn(onSubmitSignIn)}
						className="w-full max-w-sm space-y-4"
					>
						<h2 className="text-xl font-bold text-gray-800 mb-6 md:text-2xl text-center">
							Log in to your account
						</h2>

						{/* <div>
							<div className="flex flex-col items-center gap-4 justify-center">
								<GoogleOAuthProvider clientId="268834977332-7hlgvmmp30mg8slsitd67dmnm818odtl.apps.googleusercontent.com">
									<GoogleLogin
										onSuccess={handleGoogleLogin}
										onError={() => console.log("Login Failed")}
									/>
								</GoogleOAuthProvider>
							</div>
						</div> */}

						<div className="my-4">
							<hr className="border-gray-300" />
						</div>

						<p className="text-sm text-gray-500 mb-2 text-center">
							Sign in using e-mail:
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
								{...registerSignIn("email", { required: "Email is required" })}
								className="text-black h-12 mt-1 mb-10 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
							/>
							{errorsSignIn.email && (
								<p className="text-sm text-red-600">{errorsSignIn.email.message}</p>
							)}
						</div>

						<div>
							<div className="flex flex-row justify-between">
								<label
									htmlFor="password"
									className="block text-sm font-medium text-[#5C5C5C]"
								>
									Password
								</label>
								<span
									onClick={() => setForgotPasswordMode(true)}
									className="text-[#384696] hover:underline hover:cursor-pointer"
								>
									Forgot Password ?
								</span>
							</div>

							<input
								id="password"
								type="password"
								{...registerSignIn("password", {
									required: "Password is required",
								})}
								className="text-black h-12 mt-1 mb-10 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
							/>
							{errorsSignIn.password && (
								<p className="text-sm text-red-600">
									{errorsSignIn.password.message}
								</p>
							)}
						</div>

						{errorMessage && (
							<div className="text-red-500 text-sm text-center">{errorMessage}</div>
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
							Sign in
						</button>

						<p className="text-center text-sm text-gray-500 mt-4">
							Don’t have an account?{"  "}
							<a href="/signup" className="text-[#384696] hover:underline">
								{loading ? <span>Loading...</span> : "Sign Up"}
							</a>
						</p>
					</form>
				)}
			</div>

			<div className="h-[200px] bg-[#384696] md:basis-[10%] md:h-full"></div>
		</div>
	);
}

// function GoogleSVG() {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="auth"
//       viewBox="0 0 256 262"
//     >
//       <path
//         fill="#4285f4"
//         d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
//       />
//       <path
//         fill="#34a853"
//         d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
//       />
//       <path
//         fill="#fbbc05"
//         d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"
//       />
//       <path
//         fill="#eb4335"
//         d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
//       />
//     </svg>
//   );
// }

// function LinkedinSVG() {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="auto"
//       viewBox="0 0 256 256"
//     >
//       <g fill="none">
//         <rect width="256" height="256" fill="#fff" rx="60" />
//         <rect width="256" height="256" fill="#0a66c2" rx="60" />
//         <path
//           fill="#fff"
//           d="M184.715 217.685h29.27a4 4 0 0 0 4-3.999l.015-61.842c0-32.323-6.965-57.168-44.738-57.168c-14.359-.534-27.9 6.868-35.207 19.228a.32.32 0 0 1-.595-.161V101.66a4 4 0 0 0-4-4h-27.777a4 4 0 0 0-4 4v112.02a4 4 0 0 0 4 4h29.268a4 4 0 0 0 4-4v-55.373c0-15.657 2.97-30.82 22.381-30.82c19.135 0 19.383 17.916 19.383 31.834v54.364a4 4 0 0 0 4 4M38 59.628c0 11.864 9.767 21.626 21.632 21.626c11.862-.001 21.623-9.769 21.623-21.631C81.253 47.761 71.491 38 59.628 38C47.762 38 38 47.763 38 59.627m6.959 158.058h29.307a4 4 0 0 0 4-4V101.66a4 4 0 0 0-4-4H44.959a4 4 0 0 0-4 4v112.025a4 4 0 0 0 4 4"
//         />
//       </g>
//     </svg>
//   );
// }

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
