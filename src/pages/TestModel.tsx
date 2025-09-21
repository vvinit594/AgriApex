import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const TestModel = () => {
  const [soilContents, setSoilContents] = useState({
    nitrogen: [50],
    phosphorus: [50],
    potassium: [50],
    moisture: [50],
  });

  const [weather, setWeather] = useState({
    temperature: "",
    humidity: "",
  });

  const [form, setForm] = useState({
    crop: "",
    soilType: "",
  });

  const [fertilizerResult, setFertilizerResult] = useState("");

  const handlePredict = () => {
    setFertilizerResult("NPK 10-26-26 (2 kg/acre)");
  };

  const handlePreset = (preset: number) => {
    const presets = {
      1: { nitrogen: [40], phosphorus: [35], potassium: [45], moisture: [60] },
      2: { nitrogen: [55], phosphorus: [40], potassium: [50], moisture: [55] },
      3: { nitrogen: [65], phosphorus: [45], potassium: [55], moisture: [50] },
      4: { nitrogen: [70], phosphorus: [50], potassium: [60], moisture: [45] },
    };
    setSoilContents(presets[preset as keyof typeof presets]);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <AppSidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-agri-primary">Input Simulator Portal</h1>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
            <span className="text-sm font-medium">user1</span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-12 gap-6 h-full">
            {/* Soil Contents */}
            <Card className="col-span-5 bg-slate-700 text-white">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-6">Soil contents</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-agri-accent font-medium w-12">N (ppm):</span>
                    <Slider
                      value={soilContents.nitrogen}
                      onValueChange={(value) => setSoilContents(prev => ({ ...prev, nitrogen: value }))}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={soilContents.nitrogen[0]}
                      onChange={(e) => setSoilContents(prev => ({ ...prev, nitrogen: [Number(e.target.value)] }))}
                      className="w-16 h-8 text-black"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-agri-accent font-medium w-12">P (ppm):</span>
                    <Slider
                      value={soilContents.phosphorus}
                      onValueChange={(value) => setSoilContents(prev => ({ ...prev, phosphorus: value }))}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={soilContents.phosphorus[0]}
                      onChange={(e) => setSoilContents(prev => ({ ...prev, phosphorus: [Number(e.target.value)] }))}
                      className="w-16 h-8 text-black"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-agri-accent font-medium w-12">K (ppm):</span>
                    <Slider
                      value={soilContents.potassium}
                      onValueChange={(value) => setSoilContents(prev => ({ ...prev, potassium: value }))}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={soilContents.potassium[0]}
                      onChange={(e) => setSoilContents(prev => ({ ...prev, potassium: [Number(e.target.value)] }))}
                      className="w-16 h-8 text-black"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-agri-accent font-medium w-12">M (%):</span>
                    <Slider
                      value={soilContents.moisture}
                      onValueChange={(value) => setSoilContents(prev => ({ ...prev, moisture: value }))}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={soilContents.moisture[0]}
                      onChange={(e) => setSoilContents(prev => ({ ...prev, moisture: [Number(e.target.value)] }))}
                      className="w-16 h-8 text-black"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right Column */}
            <div className="col-span-7 space-y-6">
              {/* Weather */}
              <Card className="bg-slate-700 text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Weather</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-agri-accent font-medium">Temperature:</span>
                      <Input
                        type="number"
                        value={weather.temperature}
                        onChange={(e) => setWeather(prev => ({ ...prev, temperature: e.target.value }))}
                        className="w-20 h-8 text-black"
                        placeholder="25"
                      />
                      <span className="text-sm">(Celsius)</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-agri-accent font-medium">Humidity:</span>
                      <Input
                        type="number"
                        value={weather.humidity}
                        onChange={(e) => setWeather(prev => ({ ...prev, humidity: e.target.value }))}
                        className="w-20 h-8 text-black"
                        placeholder="65"
                      />
                      <span className="text-sm">(%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Form */}
              <Card className="bg-agri-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Form</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="font-medium w-20">Crop:</span>
                      <Select value={form.crop} onValueChange={(value) => setForm(prev => ({ ...prev, crop: value }))}>
                        <SelectTrigger className="bg-white text-black">
                          <SelectValue placeholder="Select crop" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="rice">Rice</SelectItem>
                          <SelectItem value="wheat">Wheat</SelectItem>
                          <SelectItem value="corn">Corn</SelectItem>
                          <SelectItem value="soybean">Soybean</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="font-medium w-20">Soil type:</span>
                      <Select value={form.soilType} onValueChange={(value) => setForm(prev => ({ ...prev, soilType: value }))}>
                        <SelectTrigger className="bg-white text-black">
                          <SelectValue placeholder="Select soil type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clay">Clay</SelectItem>
                          <SelectItem value="sandy">Sandy</SelectItem>
                          <SelectItem value="loamy">Loamy</SelectItem>
                          <SelectItem value="silt">Silt</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Presets */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex gap-4 justify-center">
                    {[1, 2, 3, 4].map((preset) => (
                      <Button
                        key={preset}
                        onClick={() => handlePreset(preset)}
                        className="bg-slate-700 hover:bg-slate-600 text-white px-6"
                      >
                        Preset{preset}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Predict Button */}
              <div className="flex justify-center">
                <Button
                  onClick={handlePredict}
                  className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 text-lg font-medium"
                >
                  Predict fertilizer 🧪
                </Button>
              </div>

              {/* Results */}
              <div className="flex items-center gap-4 justify-center">
                <div className="bg-agri-accent text-agri-dark px-6 py-3 rounded-lg font-medium">
                  Fertilizer suggested
                </div>
                <span className="text-2xl">→</span>
                <div className="bg-white border border-gray-300 px-6 py-3 rounded-lg min-w-48 text-center">
                  {fertilizerResult || ""}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TestModel;