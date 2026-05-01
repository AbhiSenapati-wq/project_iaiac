import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";

export default function CertificateResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cert = state?.certificate;

  // If no data, redirect back
  if (!cert) {
    navigate("/student-certificate");
    return null;
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center bg-[#FBFFEA] px-4 py-12 min-h-screen">
        {/* PAGE TITLE */}
        <h1 className="mb-4 font-bold text-[#08395D] text-2xl md:text-3xl text-center">
          Certificate Verification Result
        </h1>

        {/* VERIFIED BADGE */}
        <div className="flex items-center gap-2 bg-[#C9973A]/20 mb-8 px-6 py-2 rounded-full font-semibold text-[#C9973A]">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          Verified Certificate
        </div>

        {/* CERTIFICATE TEMPLATE */}
        <div
          id="certificate-print"
          className="bg-background-light shadow-2xl mb-10 p-8 md:p-12 border-[#08395D] border-4 rounded-xl w-full max-w-4xl"
        >
          {/* HEADER */}
          <div className="mb-6 text-center">
            <img
              src="/assets/content/Logo.png"
              alt="IAIAC"
              className="mx-auto mb-4 w-24 object-contain"
            />
            <h2 className="font-bold text-[#08395D] text-2xl md:text-3xl">
              Certificate of Completion
            </h2>
            <p className="mt-2 text-text-muted">This is to certify that</p>
          </div>

          {/* STUDENT NAME */}
          <h3 className="drop-shadow mb-4 font-bold text-[#665D1E] text-3xl md:text-4xl text-center">
            {cert.student_name}
          </h3>

          {/* TEXT */}
          <p className="mb-6 text-text-secondary text-lg text-center">
            has successfully completed the course
          </p>

          {/* COURSE */}
          <h4 className="mb-8 font-semibold text-[#08395D] text-xl md:text-2xl text-center">
            {cert.course_name}
          </h4>

          {/* DETAILS GRID */}
          <div className="gap-6 grid grid-cols-2 md:grid-cols-3 mb-8 py-6 border-border-light border-t border-b text-center">
            <div>
              <p className="text-text-muted text-sm">Certificate No.</p>
              <p className="font-semibold text-sm">{cert.certificate_number}</p>
            </div>
            <div>
              <p className="text-text-muted text-sm">Grade</p>
              <p className="font-semibold text-[#08395D] text-lg">
                {cert.grade || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-text-muted text-sm">Score</p>
              <p className="font-semibold text-[#08395D] text-lg">
                {cert.score ? `${cert.score}%` : "N/A"}
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex justify-between items-end mt-8">
            <div className="text-center">
              <div className="pt-2 border-gray-400 border-t w-36">
                <p className="text-text-secondary text-sm">Director</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-text-muted text-sm">Date of Issue</p>
              <p className="font-semibold text-sm">{formatDate(cert.issue_date)}</p>
            </div>
            <div className="text-center">
              <div className="pt-2 border-gray-400 border-t w-36">
                <p className="text-text-secondary text-sm">Authorized Sign</p>
              </div>
            </div>
          </div>
        </div>

        {/* VERIFICATION DETAILS */}
        <div className="bg-background-light shadow-md mb-8 p-6 border border-[#C9973A] rounded-xl w-full max-w-3xl">
          <h3 className="mb-4 pb-2 border-b font-semibold text-[#08395D]">
            Verification Details
          </h3>
          <div className="gap-4 grid md:grid-cols-2 text-sm">
            <div>
              <span className="text-text-muted">Student Name:</span>{" "}
              <span className="ml-1 font-medium">{cert.student_name}</span>
            </div>
            <div>
              <span className="text-text-muted">Course:</span>{" "}
              <span className="ml-1 font-medium">{cert.course_name}</span>
            </div>
            <div>
              <span className="text-text-muted">Certificate No:</span>{" "}
              <span className="ml-1 font-medium">{cert.certificate_number}</span>
            </div>
            <div>
              <span className="text-text-muted">Issue Date:</span>{" "}
              <span className="ml-1 font-medium">{formatDate(cert.issue_date)}</span>
            </div>
            <div>
              <span className="text-text-muted">Grade:</span>{" "}
              <span className="ml-1 font-medium">{cert.grade || "N/A"}</span>
            </div>
            <div>
              <span className="text-text-muted">Status:</span>{" "}
              <span className="ml-1 font-medium text-[#854D0E]">✔ Valid & Verified</span>
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate("/student-certificate")}
            className="bg-background-light hover:bg-[#08395D] px-6 py-3 border-[#08395D] border-2 rounded-lg font-semibold text-[#08395D] hover:text-white transition"
          >
            ← Verify Another
          </button>
          <button
            onClick={() => window.print()}
            className="bg-[#08395D] hover:bg-[#665D1E] px-6 py-3 rounded-lg font-semibold text-white hover:text-[#08395D] transition"
          >
            🖨 Print Certificate
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}