"use client";
import withRedirectIfAuthenticated from "@/app/lib/withRedirectIfAuthenticated";
import SignInForm from "../../components/forms/SignInForm";

function SignIn() {
  return (
    <div className="">
      <SignInForm />
    </div>
  );
}

export default withRedirectIfAuthenticated(SignIn);
