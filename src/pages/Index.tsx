import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";

const Index = () => {
  const navigate = useNavigate();

  // For now, redirect directly to test-model page
  // In a real app, you'd check authentication status here
  useEffect(() => {
    // Simulate login success and redirect to test model
    const timer = setTimeout(() => {
      navigate("/test-model");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return <Login />;
};

export default Index;