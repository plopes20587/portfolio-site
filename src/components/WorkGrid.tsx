import CaseStudyCard from "./CaseStudyCard";
import { caseStudies } from "../siteData";
import SectionWrapper from "./SectionWrapper";
import { SECTION_HEADING_BASE } from "../lib/styles";

const WorkGrid = () => {
  return (
    <SectionWrapper id="work">
      {/* Section Title - centered, H2 style from Figma */}
      <div className="flex w-full items-center justify-center">
        <h2 className={SECTION_HEADING_BASE}>FEATURED PROJECTS</h2>
      </div>
      {/* Card Grid - 1 column mobile, 2 columns tablet/laptop, 3 columns desktop (xl: 1280px+) */}
      <div className="mx-auto mt-12 grid w-full max-w-[1320px] auto-rows-fr items-stretch justify-items-center gap-40 md:mt-[90px] md:grid-cols-2 xl:grid-cols-3 xl:gap-32">
        {caseStudies.map((study) => (
          <div key={study.slug} className="flex w-full max-w-[635px]">
            <CaseStudyCard study={study} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default WorkGrid;
