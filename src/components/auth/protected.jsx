import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";
import PageLoader from "../loader/page-loader";
import { toast } from "react-toastify";

const Protected = () => {
  // oturumu acik kullanici state i tutulmali
  const [user, setUser] = useState(undefined);

  // oturum verisine abone ol
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (activeUser) => setUser(activeUser));

    return () => unsub();
  }, []);

  // veri yuklenene kadar loader bas
  if (user === undefined) return <PageLoader />;

  // kullanici oturumu kapaliysa veya email dogrulanmamissa login e yonlendir
  if (user === null || user?.emailVerified === false) {
    if (user?.emailVerified === false)
      toast.info("Lütfen mailinizi doğrulayın");
    //auth sayfasina yonlendir
    return <Navigate to="/" replace />;
  }

  //oturum açıksa sayfayı göster

  return <Outlet context={user} />;
};

export default Protected;
