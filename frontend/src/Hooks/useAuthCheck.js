import { useState, useEffect } from "react";
import axios from "axios";

export default function useAuthCheck() {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:3000/api/student/verify",{
          withCredentials: true,
    })
    .then(res => {
      setIsAuth(res.data.authenticated);
      setLoading(false);
    })
    .catch(() => {
      setIsAuth(false);
      setLoading(false);
    });
  }, []);

  return { loading, isAuth };
}
