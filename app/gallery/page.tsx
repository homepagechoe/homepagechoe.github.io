import type { Metadata } from 'next';
import { gallery } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'Gallery' };

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" />
      <section className="section">
        <div className="container">
          {gallery.length === 0 ? (
            <Pending file="data/gallery.json" what="Photos (images go in public/images/gallery/)" />
          ) : (
            <div className="gallery-grid">
              {gallery.map((g) => (
                <figure key={g.image}>
                  <img src={g.image} alt={g.caption} loading="lazy" />
                  <figcaption>
                    {g.caption}
                    {g.date && <span className="muted"> · {g.date}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
