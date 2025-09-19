import { useEffect } from "react";
import useAuthStore from "../store/authStore";
import { useRouter } from "next/navigation";

const useAuth = () => {
  const { user, token, loading, setUser, setToken, setLoading } =
    useAuthStore();
  const router = useRouter();

  useEffect(() => {
      if (!user) {
        // go to login page if user doesn't exist
        setLoading(false);
            router.push("/signin");
      } else {
        // setUser(user);
        // setToken(await user?.getIdToken());
      }
    }, [])

  return { user, token, loading, setLoading };
};

export default useAuth;
