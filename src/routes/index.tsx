import { useEffect, useRef, useState, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Clock,
  Facebook,
  Image,
  Instagram,
  MapPin,
  MapPinned,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  Sparkles,
  Star,
  Upload,
  Volume2,
  VolumeX,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { catalogueCategories, heroSlides, shopContent, type Collection } from "@/data/catalogue";
import { SITE_URL, getHomepageSEO, generateBreadcrumbSchema, generateProductSchema } from "@/lib/seo";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function BrandWordmark({ heading = false }: { heading?: boolean }) {
  const NameTag = heading ? "h1" : "span";

  return (
    <div className="brand-wordmark" aria-label="IR RAMDURG ">
      <div className="brand-wordmark-copy">
        <NameTag className="brand-wordmark-name">IR RAMDURG </NameTag>
        <span className="brand-wordmark-location">MUDHOL • KARNATAKA</span>
        <span className="brand-wordmark-tagline">Tradition • Quality • Trust</span>
      </div>
    </div>
  );
}

function normalizeSrc(src: string) {
  if (!src) return "";
  if (src.startsWith("/public/")) {
    return src.replace(/^\/public/, "");
  }
  return src;
}

type PhotoSlotProps = {
  src: string;
  label: string;
  index: number;
  variantClass: string;
  priority?: boolean;
};

function PhotoSlot({ src, label, index, variantClass, priority = false }: PhotoSlotProps) {
  const resolvedSrc = normalizeSrc(src);

  if (resolvedSrc) {
    return (
      <img
        className={`slot-image ${variantClass}`}
        src={resolvedSrc}
        alt={label || ""}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    );
  }

  return null;
}

const categoryIcons: Record<string, LucideIcon> = {
  sarees: Sparkles,
  "mens-wear": Sparkles,
  "womens-wear": Sparkles,
  "woman-wear": Sparkles,
  "kids-wear": Sparkles,
  "shirting-suiting": Sparkles,
  wholesale: Sparkles,
};

type CategoryNavStripProps = {
  idPrefix: string;
  selectedCategoryId: string | null;
  onSelectCategory: (id: string) => void;
  navRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  ariaLabel: string;
};

function CategoryNavStrip({
  idPrefix,
  selectedCategoryId,
  onSelectCategory,
  navRef,
  className = "",
  ariaLabel,
}: CategoryNavStripProps) {
  return (
    <nav id="categories" className={`premium-category-nav ${className}`} aria-label={ariaLabel}>
      <div
        className="premium-category-scroll"
        ref={navRef}
        role="navigation"
        aria-label="Clothing categories"
      >
        {catalogueCategories.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          const CategoryIcon = categoryIcons[category.id] ?? Sparkles;

          return (
            <button
              key={`${idPrefix}-${category.id}`}
              type="button"
              aria-pressed={isSelected}
              className={`premium-category-item ${isSelected ? "is-active" : ""}`}
              onClick={() => onSelectCategory(category.id)}
            >
              <span className="premium-category-circle">
                {category.thumbnail ? (
                  <img
                    src={normalizeSrc(category.thumbnail)}
                    alt=""
                    className="premium-category-img"
                    loading="lazy"
                  />
                ) : (
                  <span className="premium-category-icon-fallback" aria-hidden="true">
                    <CategoryIcon />
                  </span>
                )}
              </span>
              <span className="premium-category-name">{category.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setIsTransitioning(true);
      setActiveSlide((current) => (current + 1) % heroSlides.length);
      setTimeout(() => setIsTransitioning(false), 600);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === activeSlide || isTransitioning) return;
      setIsTransitioning(true);
      setActiveSlide(index);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [activeSlide, isTransitioning],
  );

  const goPrev = useCallback(() => {
    goToSlide((activeSlide + heroSlides.length - 1) % heroSlides.length);
  }, [activeSlide, goToSlide]);

  const goNext = useCallback(() => {
    goToSlide((activeSlide + 1) % heroSlides.length);
  }, [activeSlide, goToSlide]);

  return (
    <section
      className="premium-hero-slider"
      aria-label="Featured collection photographs"
      aria-roledescription="carousel"
    >
      <div className="hero-slides-container">
        {heroSlides.map((slide, index) => (
          <div
            className={`hero-slide ${index === activeSlide ? "active" : ""} ${isTransitioning ? "transitioning" : ""}`}
            key={slide.label}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1} of ${heroSlides.length}`}
            aria-hidden={index !== activeSlide}
          >
            <PhotoSlot
              src={slide.image}
              label={slide.alt}
              index={index}
              variantClass="hero-photo-slot"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <button
        className="hero-arrow hero-arrow--previous"
        type="button"
        aria-label="Previous photograph"
        onClick={goPrev}
        disabled={isTransitioning}
      >
        <ChevronLeft aria-hidden="true" />
      </button>

      <button
        className="hero-arrow hero-arrow--next"
        type="button"
        aria-label="Next photograph"
        onClick={goNext}
        disabled={isTransitioning}
      >
        <ChevronRight aria-hidden="true" />
      </button>

      <div className="carousel-indicators" aria-label="Choose a banner image">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            className={`carousel-dot ${index === activeSlide ? "active" : ""}`}
            aria-label={`Show hero image ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
          />
        ))}
      </div>
    </section>
  );
}

function PremiumCategorySection({
  selectedCategoryId,
  onSelectCategory,
  navRef,
}: {
  selectedCategoryId: string | null;
  onSelectCategory: (id: string) => void;
  navRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <CategoryNavStrip
      idPrefix="premium-cat"
      selectedCategoryId={selectedCategoryId}
      onSelectCategory={onSelectCategory}
      navRef={navRef}
      className="category-nav--below-hero"
      ariaLabel="Category Navigation"
    />
  );
}

function CollectionGallery({
  selectedCategory,
  galleryRef,
  onBackHome,
}: {
  selectedCategory: (typeof catalogueCategories)[0] | undefined;
  galleryRef: React.RefObject<HTMLElement | null>;
  onBackHome: () => void;
}) {
  if (!selectedCategory) return null;

  const collections = selectedCategory.collections || [];

  // Group collections for Kids Wear (Boys/Girls)
  const groupedCollections =
    selectedCategory.id === "kids-wear"
      ? [
          {
            group: "boys",
            label: "BOYS COLLECTION",
            collections: collections.filter((c) => c.group === "boys"),
          },
          {
            group: "girls",
            label: "GIRLS COLLECTION",
            collections: collections.filter((c) => c.group === "girls"),
          },
        ]
      : [{ group: "all", label: "", collections }];

  // Build breadcrumbs for this category
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: selectedCategory.name, url: `${SITE_URL}/category/${selectedCategory.id}` },
  ]);

  // Build Product schema for each collection
  const productSchemas = groupedCollections.flatMap((group) =>
    group.collections.map((collection) =>
      generateProductSchema({
        name: collection.name,
        image: collection.image ? normalizeSrc(collection.image) : `${SITE_URL}/images/storefront.png`,
        brand: shopContent.showroomName,
        description: collection.description || `Explore ${collection.name} at ${shopContent.showroomName}, Mudhol.`,
        url: `${SITE_URL}/category/${selectedCategory.id}/collection/${collection.id}`,
      })
    )
  );

  return (
    <>
      <JsonLd data={breadcrumbs} />
      {productSchemas.map((schema, index) => (
        <JsonLd key={`product-${index}`} data={schema} />
      ))}
      <section
        className="premium-collection-gallery"
        key={selectedCategory.id}
        ref={galleryRef}
        aria-label={`${selectedCategory.name} collection`}
      >
        <div className="section-wrap">
          <div className="gallery-header">
            <span className="section-kicker">FEATURED COLLECTION</span>
            <h2 className="section-heading">{selectedCategory.name.toUpperCase()}</h2>
          </div>

          {groupedCollections.map((group) => (
            <div key={group.group} className="collection-group">
              {group.label && <h3 className="collection-group-label">{group.label}</h3>}
              <div className="collection-grid" role="list">
                {group.collections.map((collection: Collection) => (
                  <article
                    key={collection.id}
                    className="collection-card"
                    role="listitem"
                    itemScope
                    itemType="https://schema.org/Product"
                  >
                    <div className="collection-card-media">
                      {collection.image ? (
                        <img
                          src={normalizeSrc(collection.image)}
                          alt={collection.name}
                          className="collection-card-image"
                          loading="lazy"
                          itemProp="image"
                        />
                      ) : (
                        <div className="collection-image-placeholder">
                          <div className="placeholder-content">
                            <Upload className="placeholder-icon" aria-hidden="true" />
                            <span className="placeholder-text">Add Photo</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="collection-card-info">
                      <h3 className="collection-card-name" itemProp="name">
                        {collection.name}
                      </h3>
                      {collection.description && (
                        <p className="collection-card-description" itemProp="description">
                          {collection.description}
                        </p>
                      )}
                      <meta itemProp="brand" content={shopContent.showroomName} />
                      <meta itemProp="url" content={`${SITE_URL}/category/${selectedCategory.id}/collection/${collection.id}`} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}

          <div className="gallery-footer">
            <Button
              type="button"
              variant="outline"
              className="category-back-home"
              onClick={onBackHome}
            >
              Back to Categories
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function BrandStorySection() {
  return (
    <section className="premium-brand-story" id="about" aria-labelledby="story-heading">
      <div className="section-wrap">
        <div className="story-layout">
          <div className="story-media">
            <div className="story-image-wrapper">
              <PhotoSlot
                src={shopContent.storyImage}
                label="IR RAMDURG  showroom"
                index={0}
                variantClass="story-photo-slot"
              />
            </div>
            <div className="story-accent-bar" aria-hidden="true" />
          </div>

          <div className="story-content">
            <span className="section-kicker section-kicker--left">
              ROOTED IN MUDHOL • BUILT ON TRUST
            </span>
            <h2 className="section-heading section-heading--left" id="story-heading">
              OUR STORY
            </h2>

            <div className="story-description">
              <p>{shopContent.storyText}</p>
            </div>

            <ul className="trust-highlights" role="list">
              {[
                { icon: Sparkles, text: "50+ Years of Trust" },
                { icon: Star, text: "Serving Generations" },
                { icon: Sparkles, text: "Wide Clothing Collections" },
                { icon: MapPin, text: "Rooted in Mudhol" },
              ].map((highlight, index) => (
                <li key={highlight.text} className="trust-highlight-item">
                  <span className="trust-highlight-icon" aria-hidden="true">
                    <highlight.icon />
                  </span>
                  <span className="trust-highlight-text">{highlight.text}</span>
                </li>
              ))}
            </ul>

            <div className="trust-mark">
              <Star aria-hidden="true" />
              <span>{shopContent.trustLine}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OwnerSection() {
  return (
    <section className="premium-owner-section" aria-labelledby="owner-heading">
      <div className="section-wrap">
        <div className="owner-layout">
          <div className="owner-media">
            <div className="owner-image-wrapper">
              <PhotoSlot
                src={shopContent.owner.image}
                label="BADSHA RAMDURG - Owner portrait"
                index={0}
                variantClass="owner-photo-slot"
              />
            </div>
            <div className="owner-accent-ring" aria-hidden="true" />
          </div>

          <div className="owner-content">
            <span className="section-kicker section-kicker--left">
              THE PERSON BEHIND OUR LEGACY
            </span>
            <h2 className="section-heading section-heading--left" id="owner-heading">
              THE OWNER
            </h2>

            {shopContent.owner.name ? (
              <p className="owner-name">{shopContent.owner.name}</p>
            ) : (
              <div className="owner-placeholder">
                <p className="owner-placeholder-text">
                  The owner's name will be added when supplied.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);

  const videoSrc = shopContent.storeVideo ? normalizeSrc(shopContent.storeVideo) : null;
  const poster = shopContent.storyImage ? normalizeSrc(shopContent.storyImage) : null;

  const baseVideoProps = {
    src: videoSrc,
    loop: true,
    playsInline: true,
    autoPlay: true,
    preload: "metadata" as const,
    poster,
  };

  useEffect(() => {
    const setup = (video: HTMLVideoElement | null) => {
      if (!video) return;
      video.muted = true;
      const handlePlay = () => setIsPlaying(!video.paused);
      const handlePause = () => setIsPlaying(!video.paused);
      const handleError = () => setHasError(true);
      const handleVolumeChange = () => setVolume(video.volume);
      video.addEventListener("play", handlePlay);
      video.addEventListener("pause", handlePause);
      video.addEventListener("error", handleError);
      video.addEventListener("volumechange", handleVolumeChange);
      return () => {
        video.removeEventListener("play", handlePlay);
        video.removeEventListener("pause", handlePause);
        video.removeEventListener("error", handleError);
        video.removeEventListener("volumechange", handleVolumeChange);
      };
    };
    const unloadInline = setup(inlineVideoRef.current);
    const unloadLightbox = setup(lightboxVideoRef.current);
    return () => {
      unloadInline?.();
      unloadLightbox?.();
    };
  }, []);

  useEffect(() => {
    if (!isExpanded || !videoSrc) return;
    const video = lightboxVideoRef.current;
    if (!video) return;
    video.muted = isMuted;
    video.volume = volume;
    const p = video.play();
    if (p !== undefined) p.catch(() => {});
  }, [isExpanded, isMuted, volume, videoSrc]);

  const togglePlay = () => {
    const video = isExpanded ? lightboxVideoRef.current : inlineVideoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      const video = isExpanded ? lightboxVideoRef.current : inlineVideoRef.current;
      if (video) video.muted = next;
      return next;
    });
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    const video = lightboxVideoRef.current;
    if (video) {
      video.muted = v === 0;
      video.volume = v;
    }
  };

  const closeExpanded = () => {
    setIsExpanded(false);
    const video = lightboxVideoRef.current;
    if (video) {
      video.pause();
      video.muted = true;
    }
  };

  return (
    <>
      <section className="premium-video-section" aria-labelledby="video-heading">
        <div className="section-wrap">
          <div className="video-header">
            <span className="section-kicker">EXPERIENCE IR RAMDURG </span>
            <h2 className="section-heading" id="video-heading">
              A CLOSER LOOK AT OUR SHOWROOM
            </h2>
            <p className="video-subtext">A closer look at our showroom and collections.</p>
          </div>

          <div className="video-player-wrapper" role="region" aria-label="Showroom video">
            {videoSrc ? (
              <>
                {!hasError && (
                  <>
                    <video
                      ref={inlineVideoRef}
                      className="store-video"
                      {...baseVideoProps}
                      muted
                      aria-label="IR RAMDURG  showroom video tour"
                      onClick={() => setIsExpanded(true)}
                    />
                    {!isPlaying && (
                      <button
                        type="button"
                        className="video-play-overlay"
                        aria-label="Play showroom video"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePlay();
                        }}
                      >
                        <Play size={44} strokeWidth={2.5} />
                      </button>
                    )}
                    <button
                      type="button"
                      className="video-mute-toggle"
                      aria-label={isMuted ? "Enable sound" : "Disable sound"}
                      title={isMuted ? "Enable sound" : "Disable sound"}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMute();
                      }}
                    >
                      {isMuted ? <VolumeX size={20} strokeWidth={2.5} /> : <Volume2 size={20} strokeWidth={2.5} />}
                    </button>
                    <span className="video-expand-hint">Tap video to expand</span>
                  </>
                )}
                {hasError && (
                  <div className="video-placeholder" role="img" aria-label="Store video placeholder">
                    <CirclePlay aria-hidden="true" />
                    <p>Showroom Video</p>
                    <span>Video could not be loaded. Please check the video file.</span>
                  </div>
                )}
              </>
            ) : (
              <div className="video-placeholder" role="img" aria-label="Store video placeholder">
                <CirclePlay aria-hidden="true" />
                <p>Showroom Video</p>
                <span>Add the owner-supplied video to complete this section.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {isExpanded && videoSrc && !hasError && (
        <div
          className="video-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded showroom video"
        >
          <div className="video-lightbox-backdrop" onClick={closeExpanded} />
          <div className="video-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="video-lightbox-close"
              aria-label="Close video"
              onClick={(e) => {
                e.stopPropagation();
                closeExpanded();
              }}
            >
              <X size={30} strokeWidth={2.5} />
            </button>
            <div className="video-lightbox-wrapper">
              <video
                ref={lightboxVideoRef}
                className="lightbox-video"
                {...baseVideoProps}
                muted={isMuted}
                aria-label="IR RAMDURG  showroom video tour"
                onClick={togglePlay}
              />
              <div className="video-lightbox-controls">
                <button
                  type="button"
                  className="video-lightbox-play-pause"
                  aria-label={isPlaying ? "Pause" : "Play"}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                >
                  {isPlaying ? <Pause size={32} strokeWidth={2.5} /> : <Play size={32} strokeWidth={2.5} />}
                </button>
                <button
                  type="button"
                  className="video-lightbox-mute"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                >
                  {isMuted ? <VolumeX size={24} strokeWidth={2.5} /> : <Volume2 size={24} strokeWidth={2.5} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  className="video-lightbox-volume"
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                />
              </div>
              <p className="video-lightbox-hint">Sound enabled after interaction • Tap anywhere to close</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ShowroomVisitSection() {
  return (
    <section className="premium-showroom-visit" id="contact" aria-label="Visit our showroom">
      <div className="section-wrap">
        <div className="visit-header">
          <span className="section-kicker">VISIT OUR SHOWROOM</span>
          <h2 className="section-heading">EXPERIENCE THE TRADITION IN PERSON</h2>
          <p className="visit-subtext">
            Step into our showroom in Mudhol to experience the richness of authentic silk sarees,
            fine suiting, and family collections backed by 50+ years of trust.
          </p>
        </div>

        <div className="visit-content">
          <div className="visit-info-grid">
            <div className="visit-info-card">
              <div className="visit-icon" aria-hidden="true">
                <MapPin />
              </div>
              <div className="visit-info-text">
                <strong>SHOWROOM LOCATION</strong>
                <address>{shopContent.showroomAddress}</address>
                <span>{shopContent.showroomName}</span>
              </div>
            </div>

            <div className="visit-info-card">
              <div className="visit-icon" aria-hidden="true">
                <Clock />
              </div>
              <div className="visit-info-text">
                <strong>STORE TIMINGS</strong>
                <p>Open 7 Days a Week</p>
                <span>Monday – Sunday: 9:30 AM – 9:30 PM</span>
              </div>
            </div>

            <div className="visit-info-card">
              <div className="visit-icon" aria-hidden="true">
                <Phone />
              </div>
              <div className="visit-info-text">
                <strong>DIRECT CONTACT</strong>
                <p>{shopContent.trustLine}</p>
                <span>Wholesale & Retail Inquiries</span>
              </div>
            </div>
          </div>

          <div className="visit-showroom-panel">
            <div className="visit-showroom-image">
              <PhotoSlot
                src={shopContent.storyImage}
                label="IR RAMDURG TEXTTILES showroom"
                index={1}
                variantClass="visit-store-image"
              />
            </div>

            <div className="visit-showroom-details">
              <span className="section-kicker section-kicker--left">VISIT OUR SHOWROOM</span>
              <h3 className="visit-showroom-name">{shopContent.showroomName}</h3>
              <address className="visit-showroom-address">{shopContent.showroomAddress}</address>
              <a
                className="visit-directions-button"
                href={shopContent.mapsDestination}
                target="_blank"
                rel="noreferrer"
              >
                <MapPinned aria-hidden="true" />
                GET DIRECTIONS
              </a>
            </div>
          </div>

          <div className="visit-map-wrapper">
            <iframe
              className="visit-map-embed"
              src={shopContent.mapsEmbed}
              title="Map showing IR RAMDURG TEXTTILES in Mudhol"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PremiumFooter() {
  return (
    <footer className="premium-footer" role="contentinfo">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-column footer-brand">
            <BrandWordmark />
            <p className="footer-description">{shopContent.footerDescription}</p>
            <p className="footer-line">50+ Years of Trust</p>
            <p className="footer-line">Rooted in Mudhol, Karnataka</p>

            <div className="footer-social-section">
              <h3 className="footer-follow-heading">FOLLOW US</h3>
              <div className="footer-social" aria-label="Follow IR RAMDURG ">
                <a
                  className="social-link social-instagram"
                  href={shopContent.socialMedia.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow IR RAMDURG  on Instagram"
                >
                  <Instagram aria-hidden="true" />
                </a>
                {shopContent.socialMedia.facebook ? (
                  <a
                    className="social-link social-facebook"
                    href={shopContent.socialMedia.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Follow IR RAMDURG  on Facebook"
                  >
                    <Facebook aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  className="social-link social-whatsapp"
                  href={`https://wa.me/${shopContent.departmentContacts[0].phone}?text=${encodeURIComponent(shopContent.departmentContacts[0].whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Contact IR RAMDURG  on WhatsApp"
                >
                  <MessageCircle aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-column footer-quick-links">
            <h3 className="footer-heading">QUICK LINKS</h3>
            <nav aria-label="Quick links">
              <a className="footer-link" href="#home">
                Home
              </a>
              <a className="footer-link" href="#about">
                Our Story
              </a>
              <a className="footer-link" href="#categories">
                Sarees
              </a>
              <a className="footer-link" href="#categories">
                Mens Wear
              </a>
              <a className="footer-link" href="#categories">
                Woman Wear
              </a>
              <a className="footer-link" href="#categories">
                Kids Wear
              </a>
              <a className="footer-link" href="#categories">
                Shirting & Suiting
              </a>
              <a className="footer-link" href="#contact">
                Visit Us
              </a>
            </nav>
          </div>

          <div className="footer-column footer-collections">
            <h3 className="footer-heading">OUR COLLECTIONS</h3>
            <nav aria-label="Our collections">
              {catalogueCategories.map((category) => (
                <a key={category.id} className="footer-link" href={`#category/${category.id}`}>
                  {category.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-column footer-contact">
            <h3 className="footer-heading">CONTACT OUR DEPARTMENTS</h3>

            <div className="footer-showroom-address">
              <strong>VISIT OUR SHOWROOM</strong>
              <span>{shopContent.showroomName}</span>
              <span>M G Road, Mudhol</span>
              <span>Karnataka – 587313, India</span>
            </div>

            <div className="footer-departments">
              {shopContent.departmentContacts.map((contact) => (
                <div key={contact.phone} className="footer-department">
                  <strong>{contact.department}</strong>
                  <span>{contact.phone}</span>
                  <div className="footer-actions">
                    <a href={`tel:${contact.phone}`} className="footer-action-link">
                      <Phone aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.whatsappMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="footer-action-link"
                    >
                      <MessageCircle aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {shopContent.mapsDestination ? (
              <a
                className="footer-directions"
                href={shopContent.mapsDestination}
                target="_blank"
                rel="noreferrer"
              >
                <MapPinned aria-hidden="true" />
                GET DIRECTIONS
              </a>
            ) : null}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} IR RAMDURG TEXTTILES • {shopContent.location}
          </p>
          <a className="footer-top-link" href="#home" aria-label="Back to top">
            <ArrowUp aria-hidden="true" />
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}

function FloatingContactDock() {
  const [openContactMenu, setOpenContactMenu] = useState<"whatsapp" | "call" | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenContactMenu(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="floating-contact-dock" aria-label="Quick contact">
      {openContactMenu && (
        <section
          className="floating-contact-menu"
          id="floating-contact-menu"
          aria-label={`${openContactMenu === "whatsapp" ? "WhatsApp" : "Call"} department options`}
        >
          <div className="floating-contact-menu-head">
            <strong>
              {openContactMenu === "whatsapp" ? "WhatsApp a Department" : "Call a Department"}
            </strong>
            <button
              type="button"
              onClick={() => setOpenContactMenu(null)}
              aria-label="Close contact options"
            >
              ×
            </button>
          </div>
          {shopContent.departmentContacts.map((contact) => (
            <a
              className="floating-contact-option"
              key={`${openContactMenu}-${contact.phone}`}
              href={
                openContactMenu === "whatsapp"
                  ? `https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.whatsappMessage)}`
                  : `tel:${contact.phone}`
              }
              target={openContactMenu === "whatsapp" ? "_blank" : undefined}
              rel={openContactMenu === "whatsapp" ? "noreferrer" : undefined}
            >
              <span>{contact.department}</span>
              <strong>{contact.phone}</strong>
            </a>
          ))}
        </section>
      )}
      <button
        className="floating-contact-button floating-call-button"
        type="button"
        aria-label="Call"
        aria-expanded={openContactMenu === "call"}
        aria-controls="floating-contact-menu"
        onClick={() => setOpenContactMenu(openContactMenu === "call" ? null : "call")}
      >
        <Phone aria-hidden="true" />
      </button>
      <button
        className="floating-contact-button floating-whatsapp-button"
        type="button"
        aria-label="WhatsApp"
        aria-expanded={openContactMenu === "whatsapp"}
        aria-controls="floating-contact-menu"
        onClick={() => setOpenContactMenu(openContactMenu === "whatsapp" ? null : "whatsapp")}
      >
        <MessageCircle aria-hidden="true" />
      </button>
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => {
    const seo = getHomepageSEO();
    const breadcrumbs = generateBreadcrumbSchema([
      { name: "Home", url: SITE_URL },
    ]);

    return {
      title: seo.title,
      meta: [
        { name: "description", content: seo.description },
        { name: "keywords", content: seo.keywords.join(", ") },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: seo.canonicalUrl },
        { property: "og:image", content: seo.ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.title },
        { name: "twitter:description", content: seo.description },
        { name: "twitter:image", content: seo.ogImage },
        { name: "robots", content: "index, follow" },
      ],
      links: [
        { rel: "canonical", href: seo.canonicalUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(breadcrumbs),
        },
      ],
    };
  },
  component: CatalogueHome,
});

export function CatalogueHome() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("sarees");
  const galleryRef = useRef<HTMLElement>(null);
  const topNavRef = useRef<HTMLDivElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);
  const hasSelectedCategoryRef = useRef(false);
  const isInitialLoadRef = useRef(true);

  const selectedCategory = catalogueCategories.find(
    (category) => category.id === selectedCategoryId,
  );

  const handleSelectCategory = (id: string) => {
    if (!catalogueCategories.some((category) => category.id === id)) return;
    if (window.location.hash !== `#category/${id}`) {
      window.history.pushState({ categoryId: id }, "", `#category/${id}`);
    }
    setSelectedCategoryId(id);
  };

  const handleBackHome = () => {
    window.history.pushState({ categoryId: "sarees" }, "", "#category/sarees");
    setSelectedCategoryId("sarees");
    const home = document.getElementById("home");
    if (typeof home?.scrollIntoView === "function") {
      home.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const syncCategoryFromHistory = () => {
      const match = window.location.hash.match(/^#category\/([a-z-]+)$/);
      const categoryId = match?.[1] ?? null;
      setSelectedCategoryId(
        categoryId && catalogueCategories.some((category) => category.id === categoryId)
          ? categoryId
          : "sarees",
      );
    };

    syncCategoryFromHistory();
    window.addEventListener("popstate", syncCategoryFromHistory);
    return () => window.removeEventListener("popstate", syncCategoryFromHistory);
  }, []);

  // Set initial URL to sarees category if no category hash exists
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === "#home") {
      window.history.replaceState({ categoryId: "sarees" }, "", "#category/sarees");
    }
  }, []);

  useEffect(() => {
    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      return;
    }

    if (typeof galleryRef.current?.scrollIntoView === "function") {
      galleryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    [topNavRef.current, bottomNavRef.current].forEach((navEl) => {
      if (!navEl) return;
      const activeEl = navEl.querySelector<HTMLElement>(".premium-category-item.is-active");
      if (activeEl && typeof activeEl.scrollIntoView === "function") {
        activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
  }, [selectedCategoryId]);

  return (
    <div className="site-shell" id="home">
      <header className="premium-header" aria-label="IR RAMDURG  Header">
        <div className="top-announcement-bar">
          <span className="announcement-sparkle" aria-hidden="true">
            ✦
          </span>
          <span className="announcement-text">50+ YEARS OF TRUST • SERVING GENERATIONS</span>
          <span className="announcement-sparkle" aria-hidden="true">
            ✦
          </span>
        </div>

        <div className="brand-header">
          <BrandWordmark heading />
        </div>
      </header>

      <main>
        <HeroSlider />

        <PremiumCategorySection
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={handleSelectCategory}
          navRef={topNavRef}
        />

        <CollectionGallery
          selectedCategory={selectedCategory}
          galleryRef={galleryRef}
          onBackHome={handleBackHome}
        />

        <BrandStorySection />

        <OwnerSection />

        <VideoSection />

        <ShowroomVisitSection />
      </main>

      <PremiumFooter />

      <FloatingContactDock />
    </div>
  );
}
