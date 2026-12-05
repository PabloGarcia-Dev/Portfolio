import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import "../styles/carousel.css";

interface Slide {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  poster?: string;
}

interface ImageCarouselProps {
  slides: Slide[];
}

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? "-100%" : "100%", opacity: 0 }),
};

const swipeThreshold = 80;

export default function ImageCarousel({ slides }: ImageCarouselProps) {
  const [[currentIndex, direction], setSlideState] = useState([0, 0]);
  const currentSlide = slides[currentIndex];
  const hasMultipleSlides = slides.length > 1;

  function goToSlide(requestedIndex: number) {
    const wrappedIndex = (requestedIndex + slides.length) % slides.length;
    const nextDirection = requestedIndex > currentIndex ? 1 : -1;
    setSlideState([wrappedIndex, nextDirection]);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="carousel">
        <div className="carousel-viewport">
          <AnimatePresence initial={false} custom={direction}>
            {currentSlide.type === "video" ? (
              <motion.video
                key={currentIndex}
                src={currentSlide.src}
                poster={currentSlide.poster}
                aria-label={currentSlide.alt}
                className="carousel-image"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeOut" }}
                controls
                playsInline
                preload="metadata"
              />
            ) : (
            <motion.img
              key={currentIndex}
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="carousel-image"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }}
              drag={hasMultipleSlides ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_event, dragInfo) => {
                if (dragInfo.offset.x < -swipeThreshold) goToSlide(currentIndex + 1);
                else if (dragInfo.offset.x > swipeThreshold) goToSlide(currentIndex - 1);
              }}
              draggable={false}
            />
           )}
          </AnimatePresence>

        {hasMultipleSlides && (
            <>
              <button className="carousel-arrow previous" onClick={() => goToSlide(currentIndex - 1)} aria-label="Previous image">‹</button>
              <button className="carousel-arrow next" onClick={() => goToSlide(currentIndex + 1)} aria-label="Next image">›</button>
            </>
          )}
        </div>

        {currentSlide.caption && <p className="carousel-caption">{currentSlide.caption}</p>}

        {hasMultipleSlides && (
          <div className="carousel-dots">
            {slides.map((slide, dotIndex) => (
              <button
                key={slide.src}
                className="carousel-dot"
                onClick={() => goToSlide(dotIndex)}
                aria-label={`Go to image ${dotIndex + 1}`}
                aria-current={dotIndex === currentIndex}
              />
            ))}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}