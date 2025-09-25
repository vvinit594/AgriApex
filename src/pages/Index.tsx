import { Button } from "@/components/ui/button";
import { BrandingSection } from "@/components/BrandingSection";

const Index = () => {
  const handleContinueWithWebsite = () => {
    // Navigate to TestModel page
    window.location.href = "/test-model";
  };

  const handleOpenSarthiWebsite = () => {
    // Open the external website in a new tab
    window.open("https://figma-cal-vista.vercel.app/", "_blank");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="flex-1">
        <BrandingSection />
      </div>

      {/* Right Side - Navigation Options */}
      <div className="flex-1 bg-agri-light flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Agri Apex</h2>
            <p className="text-gray-600">Choose your preferred option to continue</p>
          </div>
          
          <div className="space-y-4">
            <Button 
              onClick={handleContinueWithWebsite}
              className="w-full h-12 text-lg font-medium"
              size="lg"
            >
              Continue with this website
            </Button>
            
            <Button 
              onClick={handleOpenSarthiWebsite}
              variant="outline"
              className="w-full h-12 text-lg font-medium"
              size="lg"
            >
              Open Sarthi website
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;