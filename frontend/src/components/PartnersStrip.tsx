import { api, useApi } from "../api";
import Marquee from "./Marquee";
import SectionHeader from "./SectionHeader";

export default function PartnersStrip() {
  const { data: partners } = useApi(api.partners);

  return (
    <section className="section section--cream">
      <div className="container">
        <SectionHeader
          eyebrow="Our partners"
          title="*Partners & sponsors*"
          link={{ to: "/our-supporters", label: "All sponsors and partners" }}
        />
      </div>
      <Marquee
        items={partners ?? []}
        label="Partners and sponsors"
        renderItem={(partner) => (
          <div className="partner-tile">
            {partner.logoUrl ? <img src={partner.logoUrl} alt={partner.name} /> : partner.name}
          </div>
        )}
      />
    </section>
  );
}
