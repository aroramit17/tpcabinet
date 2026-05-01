"use client";

import Image, { StaticImageData } from "next/image";
import { FormEvent, useEffect, useState } from "react";
import heroKitchen from "../public/images/hero-kitchen.jpg";
import darkKitchen from "../public/images/dark-kitchen.jpg";
import whiteKitchen from "../public/images/white-kitchen.jpg";
import bathCustom from "../public/images/bath-custom.jpg";
import quartzDetail from "../public/images/quartz-detail.jpg";
import logo from "../public/images/tpc-logo.webp";

const blurData =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIHZpZXdCb3g9JzAgMCAxNiAxMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMScgeTE9JzAnIHkyPScxJz48c3RvcCBzdG9wLWNvbG9yPScjZjRmNGYyJy8+PHN0b3Agb2Zmc2V0PScxJyBzdG9wLWNvbG9yPScjYjlhOTg5Jy8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgZmlsbD0ndXJsKCNnKScgd2lkdGg9JzE2JyBoZWlnaHQ9JzEwJy8+PC9zdmc+";

type Service = {
  title: string;
  id: string;
  image: StaticImageData;
  copy: string;
  material: string;
  lead: string;
};

const services: Service[] = [
  {
    title: "The Kitchen: A Study in Function and Form.",
    id: "PROJECT ID: FRISCO_021",
    image: heroKitchen,
    copy: "Balanced cabinetry plans, island geometry, appliance orchestration, and finish palettes made for everyday ceremony.",
    material: "Rift oak, maple paint grade, quartz",
    lead: "Design 7 days / Build 6-8 weeks"
  },
  {
    title: "The Bath: Calm Surfaces, Exact Storage.",
    id: "PROJECT ID: PROSPER_014",
    image: bathCustom,
    copy: "Vanities, linen towers, millwork panels, and countertop details tuned to turn utility into a quieter ritual.",
    material: "Moisture-rated plywood, sealed hardwood",
    lead: "Design 5 days / Build 4-6 weeks"
  },
  {
    title: "The Custom Room: Millwork Without Compromise.",
    id: "PROJECT ID: DALLAS_044",
    image: darkKitchen,
    copy: "Built-ins, mudrooms, studies, pantries, and storage walls designed as architecture, not afterthought.",
    material: "Walnut, inset doors, soft-close hardware",
    lead: "Design 10 days / Build 6-10 weeks"
  }
];

const cities = [
  "Frisco",
  "Prosper",
  "Plano",
  "McKinney",
  "Allen",
  "Celina",
  "Little Elm",
  "Dallas",
  "Flower Mound",
  "Rockwall",
  "Farmers Branch",
  "Collin County"
];

export default function AtelierPage() {
  const [emailHref, setEmailHref] = useState(
    "mailto:info@tpcabinet.com?subject=Request%20Estimate"
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.18 }
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  function handleEstimate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = [
      "New estimate request from The Perfect Cabinet Virtual Atelier",
      "",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Project Type: ${form.get("project")}`,
      `City: ${form.get("city")}`,
      "",
      `Notes: ${form.get("notes")}`
    ].join("\n");

    setEmailHref(
      `mailto:info@tpcabinet.com?subject=${encodeURIComponent(
        "Request Estimate | Virtual Atelier"
      )}&body=${encodeURIComponent(body)}`
    );
  }

  return (
    <main>
      <nav className="floating-nav glass" aria-label="Primary navigation">
        <a className="brand-mark" href="#top" aria-label="The Perfect Cabinet home">
          <Image
            src={logo}
            alt=""
            width={42}
            height={42}
            placeholder="blur"
            blurDataURL={blurData}
          />
          <span>The Perfect Cabinet</span>
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#estimate">Estimate</a>
        </div>
      </nav>

      <section id="top" className="hero-shell">
        <div className="hero-kicker mono">CUSTOM CABINETRY / COLLIN COUNTY</div>
        <div className="hero-title-row">
          <h1>The Virtual Atelier for rooms built with restraint, precision, and warmth.</h1>
          <p>
            The Perfect Cabinet designs kitchens, baths, and custom millwork with
            architectural discipline and craft-level finish control.
          </p>
        </div>

        <div className="bento-hero" aria-label="Featured atelier modules">
          <article className="bento-cell hero-image-cell">
            <Image
              src={heroKitchen}
              alt="Bright custom kitchen with white cabinetry, wood island, and marble surfaces"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 64vw"
              placeholder="blur"
              blurDataURL={blurData}
            />
            <div className="image-caption glass">
              <span className="mono">PROJECT ID: FRISCO_021</span>
              <strong>Cabinetry as architecture.</strong>
            </div>
          </article>

          <article className="bento-cell program-cell">
            <span className="mono eyebrow">SIGNATURE CADENCE</span>
            <div className="countdown" aria-hidden="true">
              {Array.from({ length: 10 }, (_, index) => (
                <span key={index}>{index + 1}</span>
              ))}
            </div>
            <h2>The 10-Day Program</h2>
            <p>Measured concept, finish direction, and production-ready scope in ten focused design days.</p>
          </article>

          <article className="bento-cell material-cell">
            <span className="mono eyebrow">MATERIAL OF THE MONTH</span>
            <Image
              src={quartzDetail}
              alt="Taj Mahal quartzite countertop detail"
              width={190}
              height={190}
              placeholder="blur"
              blurDataURL={blurData}
            />
            <h2>Taj Mahal Quartzite</h2>
            <p>A warm stone language for waterfall islands, vanity decks, and soft gold hardware.</p>
          </article>
        </div>
      </section>

      <section id="services" className="section-pad putty-band">
        <div className="section-head" data-reveal>
          <span className="mono eyebrow">MODULAR SERVICE INDEX</span>
          <h2>Every room is treated as a cabinet system.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card glass" data-reveal key={service.title}>
              <div className="service-image">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurData}
                />
              </div>
              <span className="mono">{service.id}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <div className="spec-overlay">
                <dl>
                  <div>
                    <dt>Materials</dt>
                    <dd>{service.material}</dd>
                  </div>
                  <div>
                    <dt>Lead Time</dt>
                    <dd>{service.lead}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section-pad process-section">
        <div className="blueprint-copy" data-reveal>
          <span className="mono eyebrow">BLUEPRINT REVEAL</span>
          <h2>From measured intention to finished installation.</h2>
          <p>
            Our process moves from site measure to render, finish selection, fabrication,
            and a clean installation rhythm.
          </p>
        </div>
        <div className="blueprint-frame" data-reveal>
          <Image
            className="blueprint-before"
            src={whiteKitchen}
            alt="3D-style kitchen rendering and cabinet plan reference"
            fill
            sizes="(max-width: 900px) 100vw, 58vw"
            placeholder="blur"
            blurDataURL={blurData}
          />
          <Image
            className="blueprint-after"
            src={darkKitchen}
            alt="Finished custom kitchen with dark cabinetry and large island"
            fill
            sizes="(max-width: 900px) 100vw, 58vw"
            placeholder="blur"
            blurDataURL={blurData}
          />
          <div className="blueprint-line" />
        </div>
      </section>

      <section className="section-pad manifest-section">
        <div className="section-head" data-reveal>
          <span className="mono eyebrow">SERVICE MANIFEST</span>
          <h2>North Texas, stamped in sequence.</h2>
        </div>
        <div className="city-grid" data-reveal>
          {cities.map((city, index) => (
            <span className="city-stamp mono" style={{ transitionDelay: `${index * 75}ms` }} key={city}>
              {city}
            </span>
          ))}
        </div>
      </section>

      <section id="estimate" className="estimate-section">
        <Image
          src={whiteKitchen}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={blurData}
        />
        <div className="estimate-panel glass" data-reveal>
          <span className="mono eyebrow">REQUEST ESTIMATE</span>
          <h2>Begin with the room, the finish, and the constraint.</h2>
          <form onSubmit={handleEstimate}>
            <label>
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Phone
              <input name="phone" required autoComplete="tel" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Project Type
              <select name="project" defaultValue="Kitchen Cabinetry">
                <option>Kitchen Cabinetry</option>
                <option>Bathroom Vanity</option>
                <option>Custom Millwork</option>
                <option>Complete Remodel</option>
              </select>
            </label>
            <label>
              City
              <input name="city" autoComplete="address-level2" />
            </label>
            <label className="wide-field">
              Notes
              <textarea name="notes" rows={4} />
            </label>
            <button type="submit">Prepare Estimate Email</button>
            <a className="send-link" href={emailHref}>
              Send Structured Request
            </a>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div>
          <span className="mono">THE PERFECT CABINET COMPANY</span>
          <p>118 Rose Ln Unit 102, Frisco, TX 75036</p>
        </div>
        <a href="tel:+12145747878">(214) 574-7878</a>
      </footer>
    </main>
  );
}
