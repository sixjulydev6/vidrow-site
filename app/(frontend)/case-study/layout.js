import BackToTop from "../components/BackToTop";
import CaseStudyMotion from "../components/CaseStudyMotion";
import "./case-study-motion.css";

export default function CaseStudyLayout({ children }) {
  return (
    <>
      {children}
      <BackToTop />
      <CaseStudyMotion />
    </>
  );
}
