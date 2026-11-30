import { LayoutGroup } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export function ContactCardCtas({
  cvUrl = "/Peter_CV.pdf",
  cvFileName = "Peter_CV.pdf",
}) {
  return (
    <LayoutGroup>
      <div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="cta-group"
      >
        <a
          href={cvUrl}
          download={cvFileName}
          className="btn-primary focus-ring"
        >
          <Download className="btn-primary__icon" aria-hidden="true" />
          <span>my CV</span>
        </a>

        <div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}
        >
          
          <Link
            to="/contact"
            className="btn-secondary btn-secondary--card focus-ring"
          >
            <span>Contact me</span>
            <ArrowRight
              className="btn-secondary__arrow"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </LayoutGroup>
  );
}

export default ContactCardCtas;
