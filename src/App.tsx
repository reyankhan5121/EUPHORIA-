import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  BASE_PORTFOLIO_ITEMS,
  DEFAULT_MEDIA_ASSETS,
} from './data/euphoriaData';
import type {
  CustomGalleryUpload,
  ManagedSlotId,
  MediaOverrides,
  PortfolioCategory,
  PortfolioItem,
  SavedEnquiry,
  ServiceItem,
} from './types/event';
import { stepLightboxIndex } from './utils/eventUtils';
import {
  loadCustomGallery,
  loadMediaOverrides,
  loadSavedEnquiries,
  saveCustomGallery,
  saveEnquiries,
  saveMediaOverrides,
} from './utils/mediaStorage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { PortfolioSection } from './components/PortfolioSection';
import { LightboxModal } from './components/LightboxModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaBanner } from './components/CtaBanner';
import { ContactSection } from './components/ContactSection';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { Footer } from './components/Footer';

export default function App() {
  const [mediaOverrides, setMediaOverrides] = useState<MediaOverrides>(() =>
    loadMediaOverrides()
  );
  const [customGallery, setCustomGallery] = useState<CustomGalleryUpload[]>(() =>
    loadCustomGallery()
  );
  const [savedEnquiries, setSavedEnquiries] = useState<SavedEnquiry[]>(() =>
    loadSavedEnquiries()
  );

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedEventType, setPreselectedEventType] = useState<string>('');
  const [photoManagerOpen, setPhotoManagerOpen] = useState(false);

  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioItem[];
    index: number;
  }>({ items: [], index: -1 });

  const portfolioItems = useMemo<PortfolioItem[]>(() => {
    const baseResolved: PortfolioItem[] = BASE_PORTFOLIO_ITEMS.map((item) => {
      const override = item.slotId ? mediaOverrides[item.slotId] : undefined;
      return override
        ? {
            ...item,
            imageUrl: override,
            source: 'client',
          }
        : item;
    });

    const customResolved: PortfolioItem[] = customGallery.map((upload) => ({
      id: upload.id,
      title: upload.title,
      subtitle: 'Uploaded client event photograph',
      category: upload.category,
      imageUrl: upload.imageUrl,
      alt: upload.alt,
      aspect: upload.aspect,
      source: 'client',
    }));

    return [...baseResolved, ...customResolved];
  }, [mediaOverrides, customGallery]);

  const hasCustomPhotos =
    Object.keys(mediaOverrides).length > 0 || customGallery.length > 0;

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnquireForService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(null);
      setPreselectedEventType(serviceTitle);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleOpenLightbox = useCallback(
    (list: PortfolioItem[], index: number) => {
      setLightboxState({ items: list, index });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState({ items: [], index: -1 });
  }, []);

  const handleStepLightbox = useCallback((direction: 'next' | 'prev') => {
    setLightboxState((prev) => ({
      ...prev,
      index: stepLightboxIndex(prev.index, prev.items.length, direction),
    }));
  }, []);

  const handleReplaceSlot = useCallback(
    (slotId: ManagedSlotId, dataUrl: string) => {
      setMediaOverrides((prev) => {
        const next = { ...prev, [slotId]: dataUrl };
        saveMediaOverrides(next);
        return next;
      });
    },
    []
  );

  const handleResetSlot = useCallback((slotId: ManagedSlotId) => {
    setMediaOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      saveMediaOverrides(next);
      return next;
    });
  }, []);

  const handleResetAllPhotos = useCallback(() => {
    setMediaOverrides({});
    setCustomGallery([]);
    saveMediaOverrides({});
    saveCustomGallery([]);
  }, []);

  const handleAddGalleryPhoto = useCallback((item: CustomGalleryUpload) => {
    setCustomGallery((prev) => {
      const next = [...prev, item];
      saveCustomGallery(next);
      return next;
    });
  }, []);

  const handleRemoveGalleryPhoto = useCallback((id: string) => {
    setCustomGallery((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveCustomGallery(next);
      return next;
    });
  }, []);

  const handleEnquirySubmitted = useCallback((enquiry: SavedEnquiry) => {
    setSavedEnquiries((prev) => {
      const next = [enquiry, ...prev];
      saveEnquiries(next);
      return next;
    });
  }, []);

  const heroImageUrl = mediaOverrides.hero || DEFAULT_MEDIA_ASSETS.hero.url;
  const aboutImageUrl = mediaOverrides.about || DEFAULT_MEDIA_ASSETS.about.url;
  const aboutSecondaryUrl =
    mediaOverrides['wedding-aisle'] || DEFAULT_MEDIA_ASSETS['wedding-aisle'].url;
  const ctaImageUrl = mediaOverrides.cta || DEFAULT_MEDIA_ASSETS.cta.url;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F5EF] text-[#111111]">
        <Navbar onPlanEvent={scrollToContact} />

        <main>
          <HeroSection imageUrl={heroImageUrl} onPlanEvent={scrollToContact} />

          <MarqueeRibbon />

          <AboutSection
            imageUrl={aboutImageUrl}
            secondaryImageUrl={aboutSecondaryUrl}
            isClientPhoto={Boolean(mediaOverrides.about)}
          />

        <ServicesSection
          mediaOverrides={mediaOverrides}
          onSelectService={setSelectedService}
        />

        <PortfolioSection
          items={portfolioItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onOpenLightbox={handleOpenLightbox}
          onOpenPhotoManager={() => setPhotoManagerOpen(true)}
          hasCustomPhotos={hasCustomPhotos}
        />

        <WhyChooseSection />

        <ProcessSection />

        <TestimonialsSection />

        <CtaBanner imageUrl={ctaImageUrl} onPlanEvent={scrollToContact} />

        <ContactSection
          preselectedEventType={preselectedEventType}
          savedEnquiries={savedEnquiries}
          onEnquirySubmitted={handleEnquirySubmitted}
        />
      </main>

      <Footer onOpenPhotoManager={() => setPhotoManagerOpen(true)} />

      <ServiceDetailModal
        service={selectedService}
        mediaOverrides={mediaOverrides}
        onClose={() => setSelectedService(null)}
        onEnquire={handleEnquireForService}
      />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onStep={handleStepLightbox}
      />

        <PhotoManagerModal
          open={photoManagerOpen}
          mediaOverrides={mediaOverrides}
          customGallery={customGallery}
          onClose={() => setPhotoManagerOpen(false)}
          onReplaceSlot={handleReplaceSlot}
          onResetSlot={handleResetSlot}
          onResetAll={handleResetAllPhotos}
          onAddGalleryPhoto={handleAddGalleryPhoto}
          onRemoveGalleryPhoto={handleRemoveGalleryPhoto}
        />
      </div>
    </MotionConfig>
  );
}
