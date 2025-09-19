import { useRouter } from "next/navigation";
import { ComponentType, useEffect, useState } from "react";
import { useUserStore, useInitialLoad } from "../store/userStore";

const withRedirectIfAuthenticated = <P extends object>(
  WrappedComponent: ComponentType<P>
) => {
  const NonProtectedRoute = (props: P) => {
    const [isLoading, setIsLoading] = useState(true); // Track loading state
    useInitialLoad(); // Assuming it initializes user data
    const user = useUserStore((state) => state.user);
    const router = useRouter();

    useEffect(() => {
      if (user === undefined) {
        // Don't do anything until user data is fully loaded
        setIsLoading(true);
      } else if (user) {
        // Redirect if user is authenticated
        router.push("/workspace");
      } else {
        // Stop loading if user is not authenticated
        setIsLoading(false);
      }
    }, [user, router]);

    if (isLoading) {
      return null; // Render nothing (prevents any flashing)
    }

    return <WrappedComponent {...props} />;
  };

  return NonProtectedRoute;
};

export default withRedirectIfAuthenticated;
