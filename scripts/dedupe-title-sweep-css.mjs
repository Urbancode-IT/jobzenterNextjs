import fs from "fs";
import path from "path";

const root = path.join(process.cwd(), "src");

/** Remove duplicated .title-sweep + @keyframes gradientSweep blocks from component CSS. */
const removeStandardTitleSweep = [
  "components/TopRatedCourse.css",
  "components/SuccessSection.css",
  "components/InDemandTools.css",
  "components/placement/InterviewOffers.css",
  "components/placement/HeroPlacement.css",
  "components/blogs/recentBlogs.css",
  "components/resumeBuild/components/ResumeLearn.css",
  "components/placement/WhoIsThisFor.css",
  "components/Steps.css",
  "components/interview/components/InterviewRegister.css",
  "components/study-abroad/ServicesSection.css",
  "components/study-abroad/DestinationsSection.css",
  "components/study-abroad/TestimonialsSection.css",
  "components/study-abroad/MbbsDestinationsSection.css",
  "components/AboutSection.css",
  "components/aboutus/WhyChooseUs.css",
  "components/aboutus/WhoWeAre.css",
  "components/aboutus/MissionVision.css",
  "components/career-labs/Mockinterviews/components/LearnSection.css",
  "components/career-labs/Mockinterviews/components/Hero.css",
  "components/career-labs/Mockinterviews/components/Register.css",
  "components/interview/components/InterviewHero.css",
  "components/resumeBuild/components/ResumeHero.css",
  "components/placement/WhatWe.css",
  "components/courses/coursePage.css",
];

const titleSweepBlock =
  /\/\*[\s\S]*?HEADING GRADIENT COLOR SWEEP[\s\S]*?\*\/\s*\.title-sweep\s*\{[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*/g;

const titleSweepBlockAlt =
  /\.title-sweep\s*\{[\s\S]*?animation:\s*gradientSweep[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*/g;

const faqBlock =
  /\/\* Same yellow gradient sweep[\s\S]*?@keyframes faqTitleSweep\s*\{[\s\S]*?\}\s*/g;

const placementTitleSweep =
  /\.placement-main-title\.title-sweep\s*\{[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*/g;

const moduleTitleSweep =
  /\.titleSweep\s*\{[\s\S]*?animation:\s*gradientSweep[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*/g;

for (const rel of removeStandardTitleSweep) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, "utf8");
  const before = content.length;
  content = content.replace(titleSweepBlock, "");
  content = content.replace(titleSweepBlockAlt, "");
  if (content.length !== before) {
    fs.writeFileSync(file, content);
    console.log("deduped:", rel);
  }
}

for (const rel of [
  "components/FaqSection.css",
  "components/courses/Questions.css",
]) {
  const file = path.join(root, rel);
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(faqBlock, "");
  fs.writeFileSync(file, content);
  console.log("deduped faq:", rel);
}

{
  const file = path.join(root, "components/Carousal.css");
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(placementTitleSweep, "");
  fs.writeFileSync(file, content);
  console.log("deduped: Carousal.css");
}

for (const rel of [
  "components/resumeBuild/components/ResumeKey.module.css",
  "components/interview/components/InterviewKey.module.css",
  "components/career-labs/Mockinterviews/components/KeyTakeaways.module.css",
  "components/resumeBuild/components/ResumeImportance.module.css",
]) {
  const file = path.join(root, rel);
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(moduleTitleSweep, "");
  fs.writeFileSync(file, content);
  console.log("deduped module:", rel);
}

{
  const file = path.join(root, "components/aboutus/HeroAbout.css");
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(
    /\/\*[\s\S]*?HEADING GRADIENT COLOR SWEEP[\s\S]*?\*\/\s*\.title-sweep\s*\{[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*/,
    ""
  );
  fs.writeFileSync(file, content);
  console.log("deduped: HeroAbout.css (keeps animation override)");
}

console.log("Done.");
