import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type EventItem = {
  id: string;
  title: string;
  tag: string;
  image_url: string | null;
};

export function Events() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadEvents() {
      try {
        const { data, error } = await supabase
          .from("events")
          .select("id, title, tag, image_url")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false });

        if (error) throw error;
        setEvents(data || []);
      } catch {
        setEvents([]);
      } finally {
        setLoaded(true);
      }
    }

    void loadEvents();
  }, []);

  return (
    <section id="events" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Events & Workshops
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
              Moments That Inspire
            </h2>
          </div>
          <p className="text-muted-foreground md:max-w-sm">
            Glimpses from our training sessions, seminars and career guidance events across the
            country.
          </p>
        </div>

        {!loaded ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No events are published yet.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((event) => (
              <article
                key={event.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500"
              >
                {event.image_url ? (
                  <img
                    src={event.image_url}
                    alt={event.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-primary" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="inline-block w-fit bg-accent text-accent-foreground text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                    {event.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{event.title}</h3>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
