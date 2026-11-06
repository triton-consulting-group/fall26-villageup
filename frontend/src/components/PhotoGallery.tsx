import { api, useApi } from "../api";
import Marquee from "./Marquee";
import SectionHeader from "./SectionHeader";

export default function PhotoGallery() {
  const { data: photos } = useApi(api.gallery);

  return (
    <section className="section section--white">
      <div className="container">
        <SectionHeader eyebrow="A glimpse into our programs" title="Photo Gallery" />
      </div>
      <Marquee
        items={photos ?? []}
        label="Photos from our programs"
        duration={50}
        renderItem={(photo) => (
          <div className="gallery-tile placeholder">
            {/* Empty tiles are placeholders until real photos are added in backend/src/data/content.ts */}
            {photo.src && <img src={photo.src} alt={photo.alt} />}
          </div>
        )}
      />
    </section>
  );
}
