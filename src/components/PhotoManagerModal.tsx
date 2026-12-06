import { useEffect, useState, type ChangeEvent } from 'react';
import { ImagePlus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { DEFAULT_MEDIA_ASSETS, PORTFOLIO_CATEGORIES } from '../data/euphoriaData';
import type {
  CustomGalleryUpload,
  ManagedSlotId,
  MediaOverrides,
  PortfolioCategory,
} from '../types/event';
import { ResilientImage } from './ResilientImage';

interface PhotoManagerModalProps {
  open: boolean;
  mediaOverrides: MediaOverrides;
  customGallery: CustomGalleryUpload[];
  onClose: () => void;
  onReplaceSlot: (slotId: ManagedSlotId, dataUrl: string) => void;
  onResetSlot: (slotId: ManagedSlotId) => void;
  onResetAll: () => void;
  onAddGalleryPhoto: (item: CustomGalleryUpload) => void;
  onRemoveGalleryPhoto: (id: string) => void;
}

const SLOT_ORDER: ManagedSlotId[] = [
  'hero',
  'wedding-fireworks',
  'wedding-aisle',
  'birthday-mushroom',
  'festive-durga',
  'festive-ganesh',
  'entrance-floral',
  'about',
  'cta',
];

const UPLOAD_CATEGORIES = PORTFOLIO_CATEGORIES.filter(
  (c): c is Exclude<PortfolioCategory, 'All'> => c !== 'All'
);

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

export function PhotoManagerModal({
  open,
  mediaOverrides,
  customGallery,
  onClose,
  onReplaceSlot,
  onResetSlot,
  onResetAll,
  onAddGalleryPhoto,
  onRemoveGalleryPhoto,
}: PhotoManagerModalProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<PortfolioCategory, 'All'>>('Weddings');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSlotFile = async (
    slotId: ManagedSlotId,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onReplaceSlot(slotId, dataUrl);
      setStatusMessage(`Updated "${DEFAULT_MEDIA_ASSETS[slotId].label}" with your photograph.`);
    } catch {
      setStatusMessage('Could not load the selected image file.');
    }
  };

  const handleExtraGalleryFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !file.type.startsWith('image/')) {
      setStatusMessage('Please choose an image file to add to the gallery.');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const label = newTitle.trim() || `${newCategory} Photograph`;
      onAddGalleryPhoto({
        id: `custom-${Date.now()}`,
        title: label,
        category: newCategory,
        imageUrl: dataUrl,
        alt: `${label} — uploaded client event photograph`,
        aspect: 'landscape',
      });
      setNewTitle('');
      setStatusMessage(`Added "${label}" to the portfolio and gallery.`);
    } catch {
      setStatusMessage('Could not add the selected image.');
    }
  };

  const replacedCount = Object.keys(mediaOverrides).length + customGallery.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[#C6A56B]/30 bg-[#F8F5EF] text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#111111]/12 bg-[#111111] px-6 py-5 text-[#F8F5EF] sm:px-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#D8BE8D] uppercase">
              Client Photography Studio
            </p>
            <h3
              id="photo-manager-title"
              className="mt-1 font-serif text-2xl font-medium text-[#FFFFFF]"
            >
              Upload &amp; Assign Event Photographs
            </h3>
            <p className="mt-1 text-xs text-[#F8F5EF]/70">
              Replace any illustrative preview with Euphoria Management&apos;s actual event
              photographs. Changes update immediately on this device.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo manager"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/20 text-[#F8F5EF] transition-colors hover:border-[#C6A56B] hover:text-[#C6A56B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {statusMessage && (
            <p
              role="status"
              className="mb-6 border border-[#C6A56B]/50 bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#111111]"
            >
              {statusMessage}
            </p>
          )}

          {/* Replace existing key slots */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="font-serif text-lg font-medium text-[#111111]">
              Key Placement Slots
            </h4>
            {replacedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setStatusMessage('Restored all slots to illustrative preview visuals.');
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#111111]/20 px-3 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset All to Previews</span>
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SLOT_ORDER.map((slotId) => {
              const meta = DEFAULT_MEDIA_ASSETS[slotId];
              const isReplaced = Boolean(mediaOverrides[slotId]);
              const currentUrl = mediaOverrides[slotId] || meta.url;
              return (
                <div
                  key={slotId}
                  className="flex flex-col border border-[#111111]/12 bg-[#FFFFFF] p-3"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#111111]">
                    <ResilientImage
                      src={currentUrl}
                      alt={meta.label}
                      fallbackTitle={meta.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex-1">
                    <p className="text-[11px] text-[#7D602B]">
                      {isReplaced ? 'Client Photo Active' : 'Preview Visual'}
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium text-[#111111]">
                      {meta.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#554F47]">{meta.description}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t border-[#111111]/10 pt-3">
                    <label className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap bg-[#111111] px-3 text-[11px] font-medium tracking-[0.08em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#C6A56B] hover:text-[#111111]">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isReplaced ? 'Change' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleSlotFile(slotId, e)}
                      />
                    </label>
                    {isReplaced && (
                      <button
                        type="button"
                        onClick={() => onResetSlot(slotId)}
                        aria-label={`Reset ${meta.label} to preview`}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#111111]/20 text-[#554F47] hover:border-[#111111] hover:text-[#111111]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add additional gallery frames */}
          <div className="mt-8 border-t border-[#111111]/12 pt-6">
            <h4 className="font-serif text-lg font-medium text-[#111111]">
              Add Additional Gallery Photographs
            </h4>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                aria-label="New photograph caption"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Caption (e.g. Floral Stage Decor)"
                className="h-11 border border-[#111111]/18 bg-[#FFFFFF] px-3.5 text-sm text-[#111111] placeholder:text-[#7A7268]"
              />
              <select
                aria-label="New photograph category"
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as Exclude<PortfolioCategory, 'All'>)
                }
                className="h-11 border border-[#111111]/18 bg-[#FFFFFF] px-3.5 text-sm text-[#111111]"
              >
                {UPLOAD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <label className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#C6A56B] px-4 text-xs font-semibold tracking-[0.12em] text-[#111111] uppercase transition-colors hover:bg-[#D8BE8D]">
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>Add Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleExtraGalleryFile}
                />
              </label>
            </div>

            {customGallery.length > 0 && (
              <ul className="mt-4 divide-y divide-[#111111]/10 border border-[#111111]/12 bg-[#FFFFFF]">
                {customGallery.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 px-4 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        className="h-10 w-14 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#111111]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#554F47]">{item.category}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveGalleryPhoto(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-[#554F47] hover:text-[#9E2A2B]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-[#111111]/12 bg-[#EDE5D9]/70 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 cursor-pointer items-center whitespace-nowrap bg-[#111111] px-6 text-xs font-semibold tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#C6A56B] hover:text-[#111111]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
