import CampaignFrame from "../../components/CampaignFrame";
import TagMark from "../../components/TagMark";
import { lines, films, numOf } from "../kit.jsx";
import "./generic.css";

// the basic blocks (see ./content.js), drawn in the page's own type: case
// study pages use the case study eyebrow and headings, service pages the
// service tag and headings

function Head({ d, ctx }) {
  if (ctx.kind === "services") {
    return (
      <>
        {d.label && (
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{d.label}</span>
            <TagMark />
          </div>
        )}
        {d.heading && (
          <h2 className="bc-h2" data-rv="" style={{ "--d": 80 }}>
            {lines(d.heading)}
          </h2>
        )}
      </>
    );
  }
  return (
    <>
      {(d.label || d.number) && (
        <div className="csp-eyebrow2">
          <span className="csp-eyebrow2-dot" aria-hidden="true" />
          {d.number && <b>{d.number}</b>}
          {d.number && d.label && <span className="csp-eyebrow2-sep">·</span>}
          {d.label}
        </div>
      )}
      {d.heading && <h2 className="cst-secH">{lines(d.heading)}</h2>}
    </>
  );
}

// paragraphs split on empty lines, single line breaks kept
function Prose({ text, className = "" }) {
  if (!text) return null;
  return (
    <div className={`csk-prose cmsb-prose ${className}`}>
      {String(text)
        .split(/\n\s*\n/)
        .map((p, i) => (
          <p key={i}>{lines(p.trim())}</p>
        ))}
    </div>
  );
}

function Frame({ ctx, anchor, children, className = "", ...rest }) {
  if (ctx.kind === "services") {
    return (
      <section className={`bc-kinds cmsb cmsb--sv ${className}`} id={anchor} {...rest}>
        {children}
      </section>
    );
  }
  return (
    <div className="csp-in" id={anchor} {...rest}>
      <section className={`csk-sec cmsb ${className}`}>{children}</section>
    </div>
  );
}
// the visual editor may mark it like a plain element (see CmsPage)
Frame.cmsFrame = true;

const Img = ({ src, alt, className }) => (src ? <img className={className} src={src} alt={alt || ""} loading="lazy" decoding="async" /> : null);

export const render = {
  text: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <Head d={d} ctx={ctx} />
      <Prose text={d.text} />
    </Frame>
  ),

  textImage: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <Head d={d} ctx={ctx} />
      <div className={`cmsb-split${d.side === "left" ? " cmsb-split--left" : ""}`}>
        <Prose text={d.text} />
        <Img className="cmsb-splitImg" src={d.image} alt={d.imageAlt} />
      </div>
    </Frame>
  ),

  image: (d, ctx) =>
    d.image ? (
      <Frame ctx={ctx} anchor={ctx.anchor} className={d.size === "wide" ? "cmsb--wide" : ""}>
        <figure className="cmsb-figure">
          <Img src={d.image} alt={d.imageAlt} />
          {d.caption && <figcaption>{d.caption}</figcaption>}
        </figure>
      </Frame>
    ) : null,

  gallery: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <Head d={d} ctx={ctx} />
      <div className="cmsb-gallery" style={{ "--cols": Number(d.columns) || 3 }}>
        {(d.images || []).map((im, i) => (
          <figure className="cmsb-figure" key={im.id || i}>
            <Img src={im.image} alt={im.imageAlt} />
            {im.caption && <figcaption>{im.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Frame>
  ),

  films: (d, ctx) => {
    const frames = films(d.films);
    return (
      <Frame ctx={ctx} anchor={ctx.anchor}>
        <Head d={d} ctx={ctx} />
        <div className={`cmsb-films ${d.layout === "tall" ? "cmp-frames cmp-frames--tall" : "cmp-frames"}`}>
          {frames.map((f, i) => (
            <CampaignFrame key={i} frame={f} title={f.alt || `${d.heading || "Film"} ${i + 1}`} />
          ))}
        </div>
      </Frame>
    );
  },

  video: (d, ctx) =>
    d.video ? (
      <Frame ctx={ctx} anchor={ctx.anchor}>
        <Head d={d} ctx={ctx} />
        <figure className="cmsb-figure">
          {d.loop ? (
            <video className="cmsb-video" src={d.video} poster={d.poster || undefined} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            <video className="cmsb-video" src={d.video} poster={d.poster || undefined} controls playsInline preload="metadata" />
          )}
          {d.caption && <figcaption>{d.caption}</figcaption>}
        </figure>
      </Frame>
    ) : null,

  numbers: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <Head d={d} ctx={ctx} />
      <div className="cmsb-numbers">
        {(d.numbers || []).map((n, i) => (
          <div className="cmsb-number" key={n.id || i}>
            <span className="cmsb-numVal">{n.value}</span>
            {n.desc && <p>{n.desc}</p>}
          </div>
        ))}
      </div>
    </Frame>
  ),

  cards: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <Head d={d} ctx={ctx} />
      <Prose text={d.text} className="cmsb-lead" />
      <ol className="cmsb-cards">
        {(d.cards || []).map((c, i) => (
          <li className="cmsb-card" key={c.id || i}>
            <span className="cmsb-cardNum">{numOf(d.cards?.[i], i)}</span>
            {c.title && <h3>{c.title}</h3>}
            {c.desc && <p>{lines(c.desc)}</p>}
          </li>
        ))}
      </ol>
    </Frame>
  ),

  quote: (d, ctx) => (
    <Frame ctx={ctx} anchor={ctx.anchor}>
      <figure className="cmsb-quote">
        <blockquote>{lines(d.quote)}</blockquote>
        {(d.name || d.role) && (
          <figcaption>
            <Img className="cmsb-quoteImg" src={d.image} alt="" />
            <span>
              {d.name && <b>{d.name}</b>}
              {d.role && <span>{d.role}</span>}
            </span>
          </figcaption>
        )}
      </figure>
    </Frame>
  ),
};
