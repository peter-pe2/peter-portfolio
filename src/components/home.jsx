import "./home.css";
import LetterGlitch from "./ui components/LetterGlitch";
import AnimatedContent from "./ui components/AnimatedContent.jsx";
import LogoLoop from "./ui components/LogoLoop.jsx";
import HalftoneReveal from "./ui components/HalftoneReveal.jsx";
import peterImg from "../assets/peter.png";
import Nav from "./Nav.jsx";
import TextType from "./ui components/TextType.jsx";
import ContactCard from "./ui components/ContactCard.jsx";
import CardSwap from "./ui components/CardSwap.jsx";
import brandPreview from "../assets/Screenshot 2026-11-17 034859.png";
import productPreview from "../assets/Screenshot 2026-11-17 040247.png";
import { LayoutGroup } from "motion/react";
import {
  SiReact,
  SiNodedotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiVite,
} from "react-icons/si";

const projects = [
  {
    title: "Visual identity",
    image: brandPreview,
    alt: "A letter P mark on a dark background with colorful light trails",
  },
  {
    title: "Product storefront",
    image: productPreview,
    alt: "A wireless headphones product page",
  },
];

const techLogos = [
  {
    node: <SiReact />,
    title: "React",
    hoverColor: "#0d9410",
  },
  { node: <SiNodedotjs />, title: "Node.js", hoverColor: "#0d9410" },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    hoverColor: "#0d9410",
  },
  {
    node: <SiCss />,
    title: "CSS",
    hoverColor: "#0d9410",
  },
  {
    node: <SiHtml5 />,
    title: "HTML",
    hoverColor: "#0d9410",
  },
  {
    node: <SiVite />,
    title: "Vite",
    hoverColor: "#0d9410",
  },
];

const imageLogos = [
  {
    src: "/logos/company1.png",
    alt: "Company 1",
    href: "https://company1.com",
  },
  {
    src: "/logos/company2.png",
    alt: "Company 2",
    href: "https://company2.com",
  },
  {
    src: "/logos/company3.png",
    alt: "Company 3",
    href: "https://company3.com",
  },
];

function Home() {
  return (
    <LayoutGroup>
      <div className="home-container">
        <header>
          <Nav />
        </header>
        <div className="home-background">
          <LetterGlitch
            glitchColors={["#7aff7c", "#02cd06"]}
            glitchAmount={0.3}
            speed={0.5}
            flow={0.5}
            clickEffect="none"
            baseColor="#0d9410"
            characters="0101"
            fontSize={13}
            spacing={0.8}
            interactive={false}
            intro={true}
            fontFamily="system-ui"
          />
        </div>
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="hero-stage">
            <h1 className="hero-title hero-title--bg">PORTFOLIO</h1>
            <div className="profil-pic">
              <HalftoneReveal
                src={peterImg}
                mode="mono"
                shape="ellipse"
                cellSize={3}
                angle={30}
                inkColor="#0d9410"
                paperColor="#0a0a0a"
                revealRadius={80}
                dotScale={1}
                contrast={1}
                brightness={0}
                invert={false}
                roughness={0}
                misregistration={10}
                fit="contain"
                accentColor="#ff4f2a"
                softness={0.5}
                linger={1}
                reverse={false}
                clickBurst={false}
                wander
                intro
              />
            </div>
            <h1 className="hero-title hero-title--fg" aria-hidden="true">
              PORTFOLIO
            </h1>
          </div>
          <TextType
            className="hero-text-type"
            text={[
              "Hello, ",
              "welcome to my portfolio ",
              "my name is Peter Beshoy ",
              "Frontend Developer | Software Engineer ",
            ]}
            typingSpeed={60}
            pauseDuration={2000}
            deletingSpeed={50}
            deleteMode="backspace"
            typeEffect="fade"
            mistakes={0}
            cursorStyle="bar"
            cursorGlide
            showCursor
            cursorColor="currentColor"
            prefixColor="currentColor"
            cursorBlinkDuration={0.5}
            cursorCharacter="_"
            prefix=""
          />
          <div className="logoloop-container">
            <LogoLoop
              logos={techLogos}
              speed={25}
              direction="left"
              logoHeight={48}
              gap={100}
              hoverSpeed={0}
              scaleOnHover
              ariaLabel="Technology partners"
            />
          </div>
          <div className="projects-swap-stage">
            <CardSwap
              items={projects}
              width={420}
              height={300}
              visibleCards={2}
              theme="dark"
            />
          </div>
          <ContactCard />
        </AnimatedContent>
      </div>
    </LayoutGroup>
  );
}

export default Home;
