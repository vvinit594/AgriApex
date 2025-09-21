import { BrandingSection } from "@/components/BrandingSection";
import { LoginForm } from "@/components/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="flex-1">
        <BrandingSection />
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 bg-agri-light flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default Login;