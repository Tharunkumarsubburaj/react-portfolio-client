import { useEffect } from "react";
import GetInTouch from "../Contact/GetInTouch";
import ProjectBanner from "./ProjectBanner";
import ProjectDetailCard from "./ProjectDetailCard";
import ProjectReviewCard from "./ProjectReviewCard";
import CloseModel from "../NavBar/CloseModel";

export default function ProjectDetail() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-darkGray/95 text-white min-h-screen">
      <CloseModel />
      <ProjectBanner />
      <ProjectDetailCard />
      <ProjectReviewCard />
      <GetInTouch />
    </div>
  );
}
