import type { Metadata } from 'next';
import { gallery, galleryAlbums } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'Gallery' };

export default function GalleryPage() {
  const albums = galleryAlbums();
  return (
    <>
      <PageHeader title="Gallery" intro={`${gallery.length} photos, newest first. Click a photo to see it full size.`} />
      <section className="section">
        <div className="container">
          {gallery.length === 0 ? (
            <Pending file="data/gallery.json" what="Photos" />
          ) : (
            <div className="albums">
              {albums.map((a, i) => (
                <figure key={i} className={`album${a.items.length > 2 ? ' wide' : ''}`}>
                  <div className="album-grid">
                    {a.items.map((g) => (
                      <a key={g.image} href={g.image} target="_blank" rel="noopener">
                        <img src={g.thumb} alt={a.caption} loading="lazy" width={480} height={480} />
                      </a>
                    ))}
                  </div>
                  {a.caption && <figcaption>{a.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
