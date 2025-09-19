"use client";
import withRedirectIfAuthenticated from "@/app/lib/withRedirectIfAuthenticated";
import SignUpForm from "../../components/forms/SignUpForm";

function SignUp() {
  return (
    <div className="">
      <SignUpForm />
    </div>
  );
}

export default withRedirectIfAuthenticated(SignUp);
