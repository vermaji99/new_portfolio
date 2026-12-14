import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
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

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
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
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
