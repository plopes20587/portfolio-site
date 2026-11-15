import SectionWrapper from "./SectionWrapper";
import type { SolutionCard, ImageSection, Metric } from "../types";
import { getIconSrc } from "../lib/iconMappings";

type SolutionSectionProps = {
  /** Description text below the heading */
  description?: string;
  /** Solution cards with icons */
  cards: SolutionCard[];
  /** Image to display in the showcase */
  image?: ImageSection;
  /** Metrics to display at the bottom */
  metrics?: Metric[];
  /** Optional context line shown above the metrics row */
  metricsSubtitle?: string;
};

/**
 * Solution Section component matching Figma node 1867:1284
 * Displays:
 * - Centered "The Solution" heading with optional description
 * - Solution cards in a horizontal row with icons
 * - Optional showcase image
 * - Optional metrics row with a context subtitle
 */
const SolutionSection = ({
  description,
  cards,
  image,
  metrics,
  metricsSubtitle,
}: SolutionSectionProps) => {
  if (!cards || cards.length === 0) return null;

  return (
    <SectionWrapper>
      <div className="flex w-full flex-col items-center gap-48">
        {/* Section Header - Centered */}
        <div className="flex max-w-[646px] flex-col items-center gap-8 text-center">
          <h2 className="tracking-[0.48px]">The Solution</h2>
          {description && <p className="text-body">{description}</p>}
        </div>

        {/* Solution Cards - 3 columns, centered on all screen sizes */}
        <div className="flex w-full flex-col gap-32 md:flex-row md:items-stretch">
          {cards.map((card, index) => {
            const iconSrc = getIconSrc(card.icon);
            return (
              <div key={`solution-card-${index}`} className="solution-card">
                {/* Icon Wrapper */}
                {iconSrc && (
                  <div className="solution-card-icon-wrapper">
                    <img
                      src={iconSrc}
                      alt=""
                      className="h-[var(--icon-size-small)] w-[var(--icon-size-small)]"
                    />
                  </div>
                )}
                {/* Card Content */}
                <p className="text-body-lg font-semibold">{card.title}</p>
                <p>{card.description}</p>
              </div>
            );
          })}
        </div>

        {/* Image Showcase - one image keeps the original single layout, several form a 2-column grid */}
        {image && image.images.length > 0 && (
          <div
            className={
              image.images.length === 1
                ? "flex justify-center"
                : "grid w-full gap-32 md:grid-cols-2"
            }
          >
            {image.images.map((solutionImage, imageIndex) => (
              <figure
                key={`solution-image-${imageIndex}`}
                className="flex flex-col items-center gap-16"
              >
                <div className="overflow-hidden rounded-16 border border-elements-pills-secondary-border">
                  <img
                    src={solutionImage.src}
                    alt={solutionImage.alt}
                    className="h-auto max-h-[860px] w-full max-w-[1146px] object-cover"
                    loading="lazy"
                  />
                </div>
                {solutionImage.caption && (
                  <figcaption className="text-center">
                    <p className="text-body text-text-body-500">
                      {solutionImage.caption}
                    </p>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {/* Metrics Row - Display independently of image */}
        {/* Shown with or without metrics, so pre-launch studies can explain why there are none */}
        {(metricsSubtitle || (metrics && metrics.length > 0)) && (
          <div className="flex w-full flex-col items-center justify-center gap-16">
            {metricsSubtitle && (
              <p className="mb-4 text-center font-medium text-text-body-500">
                {metricsSubtitle}
              </p>
            )}
            {metrics && metrics.length > 0 && (
              <div className="flex w-full flex-col items-center justify-center gap-32 md:flex-row">
                {metrics.map((metric, index) => (
                  <div key={`metric-${index}`} className="solution-metric">
                    <p className="text-h4 font-bold">{metric.value}</p>
                    <p className="text-text-body-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default SolutionSection;
