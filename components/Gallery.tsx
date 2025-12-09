import React, { useState } from 'react';
import { SectionId } from '../types';
import { X, ZoomIn } from 'lucide-react';

// NOTE: Using Unsplash images as placeholders that closely match the description of the user's photos.
// User should replace 'src' with their own image paths (e.g., /assets/kitchen.jpg) when deploying.
const categories = [
  {
    title: "Woonkamer & Keuken",
    images: [
      { 
        src: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=1600&auto=format&fit=crop", 
        alt: "Gezellige woonkamer met hoekbank" 
      },
      { 
        src: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop", 
        alt: "Volledig ingerichte keuken met groene kasten" 
      },
      { 
        src: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1600&auto=format&fit=crop", 
        alt: "Eethoek" 
      }
    ]
  },
  {
    title: "Slapen & Badkamer",
    images: [
      { 
        src: "https://images.unsplash.com/photo-1612152605347-f93296cb657d?q=80&w=1600&auto=format&fit=crop", 
        alt: "Slaapcabine met stapelbed" 
      },
      { 
        src: "https://images.unsplash.com/photo-1505693416388-b0346efee749?q=80&w=1600&auto=format&fit=crop", 
        alt: "Slaapkamer met tweepersoonsbed" 
      },
      { 
        src: "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop", 
        alt: "Badkamer met douche en bad" 
      }
    ]
  },
  {
    title: "Uitzicht & Omgeving",
    images: [
      { 
        src: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1600&auto=format&fit=crop", 
        alt: "Uitzicht op besneeuwde bergen vanaf balkon" 
      },
      { 
        src: "https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=1600&auto=format&fit=crop", 
        alt: "Pistes van Les Menuires" 
      },
      { 
        src: "https://images.unsplash.com/photo-1465220183275-1faa863377e3?q=80&w=1600&auto=format&fit=crop", 
        alt: "Zonnig balkon op het zuiden" 
      }
    ]
  }
];

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id={SectionId.GALLERY} className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Foto Impressie</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Krijg een indruk van Appartement Jetay en de prachtige omgeving van Les Menuires.
          </p>
        </div>

        <div className="space-y-16">
          {categories.map((cat, idx) => (
            <div key={idx}>
              <h3 className="text-xl font-semibold text-gray-800 mb-6 pl-2 border-l-4 border-primary">
                {cat.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.images.map((img, imgIdx) => (
                  <div 
                    key={imgIdx} 
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                    onClick={() => setSelectedImage(img.src)}
                  >
                    <img 
                      src={img.src} 
                      alt={img.alt} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium text-gray-900">
                        <ZoomIn size={16} />
                        Vergroten
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImage} 
            alt="Full screen" 
            className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
