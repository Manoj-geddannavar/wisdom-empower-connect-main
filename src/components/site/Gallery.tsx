import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type GalleryImage = {
  id: string;
  image_url: string;
  caption: string | null;
};

export function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadGallery() {
      try {
        const { data, error } = await supabase
          .from("gallery_images")
          .select("id, image_url, caption")
          .order("created_at", { ascending: false });

        if (error) throw error;
        const uploadedImages = (data || []).filter((img) => img.image_url);
        setImages(uploadedImages);
      } catch {
        setImages([]);
      } finally {
        setLoaded(true);
      }
    }

    void loadGallery();
  }, []);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Gallery
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            A Glimpse Into Our Journey
          </h2>
        </div>

        {!loaded ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No gallery photos are published yet.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-muted"
              >
                <img
                  src={img.image_url}
                  alt={img.caption ?? "Gallery image"}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {img.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
