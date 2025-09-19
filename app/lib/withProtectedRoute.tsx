import { useRouter } from "next/navigation";
import { ComponentType, useEffect, useState } from "react";
import { useUserStore, useInitialLoad } from "../store/userStore";

const withProtectedRoute = <P extends object>(
  WrappedComponent: ComponentType<P>
) => {
  const ProtectedRoute = (props: P) => {
    const [loading, setLoading] = useState(true);
    useInitialLoad();
    const user = useUserStore((state) => state.user);
    const router = useRouter();

    useEffect(() => {
      if (user === undefined) {
        // If user is undefined (still loading), keep loading state
        setLoading(true);
      } else if (user === null) {
        // If user is null (not authenticated), redirect to signin
        router.push("/signin");
      } else {
        // If user is authenticated, stop loading
        setLoading(false);
      }
    }, [user, router]);

    if (loading) {
      return <div>Loading...</div>; // Or a spinner or anything else to indicate loading
    }

    return <WrappedComponent {...props} />;
  };

  return ProtectedRoute;
};

export default withProtectedRoute;
