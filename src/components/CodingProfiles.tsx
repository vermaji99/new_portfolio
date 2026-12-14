import { useRef } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./styles/CodingProfiles.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const profiles = [
  {
    id: "leetcode",
    platform: "LeetCode",
    monogram: "LC",
    handle: "finalyear73",
    image: "/images/profiles/leetcode.jpg",
    imageAlt: "Screenshot of Shubham Verma's LeetCode profile",
    url: "https://leetcode.com/u/finalyear73/",
    primaryValue: "387",
    primaryLabel: "problems solved",
    secondaryValue: "1,280",
    secondaryLabel: "contest rating",
    note: "A steady focus on algorithms, problem solving, and interview preparation.",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    monogram: "CC",
    handle: "shubhamji73",
    image: "/images/profiles/codechef.jpg",
    imageAlt: "Screenshot of Shubham Verma's CodeChef profile",
    url: "https://www.codechef.com/users/shubhamji73",
    primaryValue: "520",
    primaryLabel: "problems solved",
    secondaryValue: "1,162",
    secondaryLabel: "current rating",
    note: "Contest practice and a growing collection of solved challenges.",
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    monogram: "CF",
    handle: "shuHham75",
    image: "/images/profiles/codeforces.jpg",
    imageAlt: "Screenshot of Shubham Verma's Codeforces profile",
    url: "https://codeforces.com/profile/shuHham75",
    primaryValue: "98",
    primaryLabel: "problems solved",
    secondaryValue: "831",
    secondaryLabel: "max rating",
    note: "Building speed and competitive programming fundamentals through contests.",
  },
  {
    id: "geeksforgeeks",
    platform: "GeeksforGeeks",
    monogram: "GFG",
    handle: "shubhamve2dp1",
    image: "/images/profiles/geeksforgeeks.jpg",
    imageAlt: "Screenshot of Shubham Verma's GeeksforGeeks profile",
    url: "https://www.geeksforgeeks.org/profile/shubhamve2dp1?tab=activity",
    primaryValue: "312",
    primaryLabel: "problems solved",
    secondaryValue: "585",
    secondaryLabel: "institute rank",
    note: "Practicing core data structures and algorithms with a daily problem habit.",
  },
];

const CodingProfiles = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.utils
        .toArray<HTMLElement>(".coding-profile-card")
        .forEach((card, index) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 42, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: (index % 2) * 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
    },
    { scope: sectionRef }
  );

  return (
    <section
      className="coding-profiles section-container"
      id="profiles"
      ref={sectionRef}
      aria-labelledby="coding-profiles-title"
    >
      <div className="coding-profiles-container">
        <div className="coding-profiles-heading">
          <p className="coding-profiles-eyebrow">THE PRACTICE BEHIND THE CODE</p>
          <h2 id="coding-profiles-title">
            Coding <span>profiles</span>
          </h2>
          <p className="coding-profiles-intro">
            A snapshot of my problem-solving journey across the platforms where
            I practice, compete, and keep learning.
          </p>
        </div>

        <div className="coding-profile-grid">
          {profiles.map((profile) => (
            <article
              className={`coding-profile-card profile-${profile.id}`}
              key={profile.id}
            >
              <a
                className="coding-profile-shot"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${profile.platform} profile for ${profile.handle}`}
              >
                <img
                  src={profile.image}
                  alt={profile.imageAlt}
                  loading="lazy"
                />
                <span className="coding-profile-shot-label">
                  Public profile capture
                </span>
                <span className="coding-profile-shot-action">
                  Open profile <MdArrowOutward aria-hidden="true" />
                </span>
              </a>

              <div className="coding-profile-content">
                <div className="coding-profile-brand">
                  <span className="coding-profile-monogram" aria-hidden="true">
                    {profile.monogram}
                  </span>
                  <div>
                    <h3>{profile.platform}</h3>
                    <p>@{profile.handle}</p>
                  </div>
                  <span className="coding-profile-live">LIVE PROFILE</span>
                </div>

                <div className="coding-profile-stats">
                  <div>
                    <strong>{profile.primaryValue}</strong>
                    <span>{profile.primaryLabel}</span>
                  </div>
                  <div>
                    <strong>{profile.secondaryValue}</strong>
                    <span>{profile.secondaryLabel}</span>
                  </div>
                </div>

                <p className="coding-profile-note">{profile.note}</p>
                <a
                  className="coding-profile-link"
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit {profile.platform}
                  <MdArrowOutward aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
