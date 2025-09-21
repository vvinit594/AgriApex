import { Leaf } from "lucide-react";
import agriLeaves from "@/assets/agri-leaves.png";
import progressRing from "@/assets/progress-ring.png";

export const BrandingSection = () => {
  return (
    <div className="relative bg-agri-dark min-h-screen flex flex-col justify-center items-start px-12 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-agri-accent opacity-20 -translate-x-32 -translate-y-32"></div>
      
      {/* Leaf decorations */}
      <div className="absolute top-16 right-12 opacity-80">
        <img src={agriLeaves} alt="" className="w-16 h-16 rotate-12" />
      </div>
      
      <div className="relative z-10">
        {/* Brand Logo and Name */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-agri-accent" />
            <Leaf className="w-6 h-6 text-agri-accent -ml-2" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            Agri Apex
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-white/90 text-lg mb-16 font-light">
          "Cultivate with Confidence"
        </p>

        {/* Progress Ring */}
        <div className="flex items-center justify-center">
          <div className="relative">
            <div className="w-16 h-16 border-2 border-agri-accent rounded-full flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-agri-accent border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional decorative leaf */}
      <div className="absolute bottom-32 left-8 opacity-60">
        <img src={agriLeaves} alt="" className="w-12 h-12 -rotate-45" />
      </div>
    </div>
  );
};