import { useContext } from "react";
import { AuthContext } from "../Provider/Authprovider";

const useAuth = () => {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("useAuth must be used within Authprovider");
  }

  return auth;
};

export default useAuth;
