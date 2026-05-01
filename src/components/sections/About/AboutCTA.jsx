import { trackClick } from "../../../utils/analytics";
import Button from "../../ui/Button";

export default function AboutCTA({ onOpenEnquiry }) {
  return (
    <section className="py-24 text-white" style={{ background: "#0d0d0f" }}>
      <div className="mx-auto px-6 max-w-7xl text-center">
        <span className="inline-block bg-[#C9973A]/10 mb-6 px-4 py-1 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-sm">
          GET STARTED
        </span>
        <h2 className="mb-6 font-bold text-white text-4xl">
          Ready to Start Your <span className="text-[#C9973A]">AI Journey?</span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-text-muted text-lg">
          Join IAIAC and gain industry-ready skills in AI & Machine Learning with expert mentorship, hands-on training, and 100% placement support.
        </p>
        <div className="flex sm:flex-row flex-col justify-center gap-4 mt-6">
          <Button
            variant="outline"
            onClick={() => {
              trackClick("Book Free Demo Class", "Enquiry CTA");
              onOpenEnquiry();
            }}
          >
            Book Free Demo Class
          </Button>
          <a
            href="tel:+919437152172"
            onClick={() => trackClick("Call Us CTA", "Enquiry CTA")}
          >
            <Button variant="outline">
              Call Us +91 94371 52172
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}