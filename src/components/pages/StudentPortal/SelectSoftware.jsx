import { useAuth } from "../../common/auth/AuthContext";
import { courseSoftwareMap } from "../../../data/courseSoftware";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";
import { useState } from "react";

export default function SelectSoftware() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedSoftware, setSelectedSoftware] = useState("");

  // ? FIXED LINE
  const softwareList = courseSoftwareMap[user?.education] || [];

  const handleContinue = () => {
    if (!selectedSoftware) {
      alert("Please select a software.");
      return;
    }
    navigate("/projects", { state: { selectedSoftware } });
  };

  return (
    <DashboardLayout>
      <div className="flex justify-center items-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] min-h-screen">
        <div className="bg-background-light/10 shadow-2xl backdrop-blur-xl p-10 border border-white/20 rounded-3xl w-full max-w-lg">
          <h2 className="mb-8 font-semibold text-white text-2xl text-center">
            Select Software for Your Project
          </h2>
          <select
            value={selectedSoftware}
            onChange={(e) => setSelectedSoftware(e.target.value)}
            className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-2 w-full text-white"
          >
            <option value="">-- Choose Software --</option>
            {softwareList.map((software, index) => (
              <option key={index} value={software} className="text-black">
                {software}
              </option>
            ))}
          </select>
          <button
            onClick={handleContinue}
            className="bg-[#665D1E] mt-8 py-3 rounded-xl w-full font-semibold text-black hover:scale-[1.03] transition"
          >
            Continue to Project Builder
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}