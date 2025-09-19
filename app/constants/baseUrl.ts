export const BASE_URL =
	process.env.NODE_ENV == "development"
		? "http://localhost:5000/api"
		: "https://artifex-backend-psi.vercel.app/api";
