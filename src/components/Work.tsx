import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Large screens: pinned, vertical-scroll-driven horizontal gallery.
    // Small/touch screens get a native horizontal swipe carousel (see Work.css)
    // so cards never get cut off and swiping works naturally.
    mm.add("(min-width: 1026px)", () => {
      const boxes = gsap.utils.toArray<HTMLElement>(".work-box");
      if (boxes.length === 0) return;

      let translateX: number = 0;

      function setTranslateX() {
        const box = document.getElementsByClassName("work-box");
        if (box.length === 0) return;

        const container = document.querySelector(".work-container");
        if (!container) return;

        const rectLeft = container.getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
        let padding: number =
          parseInt(window.getComputedStyle(box[0]).padding) / 2;
        translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
      }

      setTranslateX();

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // horizontal scroll tween driven by the pinned ScrollTrigger
      const scrollTween = gsap.to(".work-flex", {
        x: () => -translateX,
        ease: "none",
        paused: true,
      });

      const pinTrigger = ScrollTrigger.create({
        trigger: ".work-section",
        start: "top top",
        end: () => {
          setTranslateX();
          return `+=${translateX}`;
        },
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
        animation: scrollTween,
      });

      // reveal each card as it slides in from the right (position based, so it
      // stays in sync with the horizontal scroll instead of the whole pin length)
      const entranceTriggers: ScrollTrigger[] = [];
      if (!reduceMotion) {
        boxes.forEach((box) => {
          const tween = gsap.fromTo(
            box,
            { opacity: 0, y: 70, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: box,
                containerAnimation: scrollTween,
                start: "left 95%",
                end: "left 45%",
                scrub: true,
              },
            }
          );
          if (tween.scrollTrigger) entranceTriggers.push(tween.scrollTrigger);
        });
      }

      return () => {
        entranceTriggers.forEach((trigger) => trigger.kill());
        pinTrigger.kill();
        scrollTween.kill();
        gsap.set(".work-flex", { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);
  const projects = [
    {
      name: "Local Shop Management System",
      category: "Full Stack Development",
      tools: "React.js, Node.js, Express.js, MongoDB (User & Admin Panels)",
      image: "/images/loc-user-panel.png",
      link: "https://loc-e1-user-panel.onrender.com/",
    },
    {
      name: "School Management System",
      category: "Full Stack Development",
      tools: "React.js, Vite",
      image: "/images/school-management.png",
      link: "https://school-frontend-q25s.onrender.com/",
    },
    {
      name: "Jewellery Inventory Management System",
      category: "Full Stack Development",
      tools: "MongoDB, Express.js, React.js, Node.js, Redux, Tailwind CSS",
      image: "/images/jewellery-inventory.png",
      link: "https://invent-frontend-uv28.onrender.com/",
    },
    {
      name: "Shubham Swarn Kala Kendra",
      category: "Frontend Development",
      tools: "React.js, Vite",
      image: "/images/sskk-shop.png",
      link: "https://sskk-shop.vercel.app/",
    },
    {
      name: "Dohrighat Official Website",
      category: "Frontend Development",
      tools: "Next.js, React.js",
      image: "/images/dohari.png",
      link: "https://dohari.vercel.app/",
    },
    {
      name: "Vaibhav Swarn Kala Kendra",
      category: "Frontend Development",
      tools: "React.js, Vite",
      image: "/images/vskk.png",
      link: "https://vskk.vercel.app/",
    },
    {
      name: "Galaxy Explorer",
      category: "3D Web Experience",
      tools: "Three.js, GSAP, WebGL",
      image: "/images/galaxy-one.png",
      link: "https://galaxy-one-zeta.vercel.app/",
    },
    {
      name: "Portfolio Website",
      category: "Frontend Development",
      tools: "React.js, Vite, GSAP, Tailwind CSS",
      image: "/images/portfolio-mhkl.png",
      link: "https://new-portfolio-mhkl.vercel.app/",
    },
    {
      name: "3D Sea Explorer",
      category: "3D Web Experience",
      tools: "Three.js, React.js, WebGL",
      image: "/images/sea-lime.png",
      link: "https://sea-lime-six.vercel.app/",
    },
    {
      name: "TORD Fresh",
      category: "E-Commerce Development",
      tools: "Next.js, React.js",
      image: "/images/tord-web.png",
      link: "https://tord-web.onrender.com/",
    },
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-glow" aria-hidden="true" />
      <div className="work-container section-container">
        <div className="work-head">
          <h2>
            My <span>Work</span>
          </h2>
          <p className="work-tagline">
            A curated selection of platforms, products and immersive web
            experiences I've designed and built.
          </p>
        </div>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p className="work-cat">{project.category}</p>
                  </div>
                </div>
                <div className="work-tools">
                  <h4>Tools &amp; Features</h4>
                  <p>{project.tools}</p>
                </div>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
