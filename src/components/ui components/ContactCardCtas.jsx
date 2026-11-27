import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export function ContactCardCtas({ email = "peterbtalaat@gmail.com" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="cta-group"
      >
        <button
          type="button"
          onClick={handleCopy}
          className="btn-primary focus-ring"
        >
          {copied ? (
            <>
              <Check className="btn-primary__icon" aria-hidden="true" />
              <span>Copied email!</span>
            </>
          ) : (
            <>
              <Mail className="btn-primary__icon" aria-hidden="true" />
              <span>Get in touch</span>
            </>
          )}
        </button>

        <motion.div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}
        >
          <Link
            to="/projects"
            className="btn-secondary btn-secondary--card focus-ring"
          >
            <span>See projects</span>
            <ArrowRight
              className="btn-secondary__arrow"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}

export default ContactCardCtas;
