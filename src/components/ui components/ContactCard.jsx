import { Mail } from "lucide-react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { ContactCardCtas } from "./ContactCardCtas";
import GradientASCII from "./GradientASCII.jsx";

import "./ContactCard.css";

export function ContactCard() {
  return (
    <section className="contact-section">
      <div className="contact-card-outer">
        <div className="contact-card-inner">
          <div style={{ width: "100%", height: "600px", position: "relative" }}>
            <GradientASCII
              colors={["#0d9410", "#00ff04", "#00dc04", "#02cd06"]}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
            />
          </div>
          <div className="contact-card-grid">
            <div className="contact-card-left">
              <h2 className="contact-card-title">Let&rsquo;s connect</h2>
              <p className="contact-card-desc">
                I&rsquo;m always open to discussing new projects, creative
                ideas, or opportunities to be part of your visions. Just reach
                out!
              </p>
              <ContactCardCtas email="peterbtalaat@gmail.com" />
            </div>

            <div className="contact-card-right">
              <div className="contact-socials">
                <SocialIcon
                  href="mailto:peterbtalaat@gmail.com"
                  label="Email"
                  icon={Mail}
                />
                <SocialIcon
                  href="https://github.com/peter-pe2"
                  label="GitHub"
                  icon={FaGithub}
                />
                <SocialIcon
                  href="https://www.linkedin.com"
                  label="LinkedIn"
                  icon={FaLinkedinIn}
                />
              </div>
              <div className="contact-credit">
                <p className="contact-credit__primary">
                  {new Date().getFullYear()} &copy; Peter Beshoy
                </p>
                <p className="contact-credit__secondary">
                  Built with React &amp; JavaScript
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, icon: IconComponent }) {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a
      href={href}
      aria-label={label}
      className="social-icon-link focus-ring"
      {...props}
    >
      {IconComponent && (
        <IconComponent
          className="social-icon-lucide"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </a>
  );
}

export default ContactCard;
