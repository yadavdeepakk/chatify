import {
  SignedIn,
  SignedOut,
  SignIn,
  SignUp,
  useAuth,
} from "@clerk/clerk-react";
import { useEffect } from "react";

function App() {
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
  if (!isSignedIn) return;

  const callBackend = async () => {
    const token = await getToken();

    const res = await fetch("http://localhost:5000/api/test/protected", {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ CORRECT
      },
    });

    const data = await res.json();
    console.log("Backend response:", data);
  };

  callBackend();
}, [isSignedIn, getToken]);

  return (
    <div style={{ padding: "40px" }}>
      <SignedOut>
        <SignIn />
        <SignUp />
      </SignedOut>

      <SignedIn>
        <h2>Logged in successfully 🎉</h2>
        <p>Check console for backend response</p>
      </SignedIn>
    </div>
  );
}

export default App;
