import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../shared/button/Button";
import { Icon } from "../shared/icons/Icon";
import PenLink from "../shared/paper/PenLink";
import Swatch from "./Swatch";
import { ratio, useFor as usableFor } from "../../lib/contrast";
import "./brand-page.css";

// The page every brand gets. Words, colors and type come from `brand` (see
// src/data/brands); the pieces only that brand has, like its logo, character
// and live controls, are passed in. Anything missing is left off the page,
// and `theme` can re-point the --brand-* variables in brand-page.css.

function Section({ id, title, intro, className = "", children }) {
  return (
    <section className={`brand-section ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <header className="brand-section__head">
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  );
}

export function Rules({ items }) {
  return <ul className="brand-rules">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function More({ label, children }) {
  return (
    <details className="brand-more">
      <summary><span>{label}</span><Icon name="arrow-down" size={18} /></summary>
      {children}
    </details>
  );
}

function Color({ color }) {
  const [copied, setCopied] = useState("");
  const [status, setStatus] = useState("");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // `id` keeps the same hex in two places from both saying "copied"
  const copy = (id) => async (hex) => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(id);
      setStatus(`${hex} copied`);
    } catch {
      setStatus(`Couldn’t copy. The hex is ${hex}.`);
    }
    timer.current = setTimeout(() => { setCopied(""); setStatus(""); }, 1600);
  };
  const byToken = Object.fromEntries((color.scales ?? []).flatMap(({ steps }) => steps.map((s) => [s.token, s.hex])));

  return (
    <Section id="color" title={color.title} intro={color.intro}>
      <div className="brand-card brand-anchors">
        {color.anchors.map((c) => (
          <Swatch key={c.title} {...c} label="" detail={c.token} note={c.job} copied={copied === c.title} onCopy={copy(c.title)} />
        ))}
      </div>
      {color.scales && (
        <More label="See the full scales">
          <p className="brand-note">{color.scalesNote}</p>
          {color.scales.map(({ name, steps }) => (
            <div className="brand-scale" key={name}>
              <h3>{name}</h3>
              <div className="brand-scale__steps">
                {steps.map((s) => (
                  <Swatch
                    key={s.token}
                    hex={s.hex}
                    title={s.title}
                    label={s.step}
                    detail={`${ratio(s.hex, color.ground)} · ${usableFor(s.hex, color.ground)}`}
                    copied={copied === s.token}
                    onCopy={copy(s.token)}
                  />
                ))}
              </div>
            </div>
          ))}
        </More>
      )}
      {color.roles && (
        <More label="See what each color does">
          <p className="brand-note">{color.rolesNote}</p>
          <table className="brand-roles">
            <thead><tr><th scope="col">Role</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
            <tbody>
              {color.roles.map(([role, ...tokens]) => (
                <tr key={role}>
                  <th scope="row">{role}</th>
                  {tokens.map((token, i) => (
                    <td key={i}><span className="brand-roles__chip" style={{ background: byToken[token] }} />{token}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </More>
      )}
      <p className="visually-hidden" role="status">{status}</p>
    </Section>
  );
}

function Type({ type }) {
  return (
    <Section id="type" title={type.title} intro={type.intro}>
      <div className="brand-faces">
        {type.faces.map((face) => (
          <article key={face.name}>
            <p className="brand-faces__sample" style={{ fontFamily: face.family }}>{face.sample}</p>
            <div>
              <h3>{face.name} {face.job}</h3>
              <p>{face.use}</p>
            </div>
          </article>
        ))}
      </div>
      <More label="See the sizes">
        <table className="brand-roles">
          <thead><tr><th scope="col">Style</th><th scope="col">Size in px</th><th scope="col">Face</th></tr></thead>
          <tbody>{type.sizes.map(([name, size, face]) => <tr key={name}><th scope="row">{name}</th><td>{size}</td><td>{face}</td></tr>)}</tbody>
        </table>
      </More>
    </Section>
  );
}

export default function BrandPage({ brand, theme, portrait, story, mark, character, controls, downloads = [] }) {
  const { color, type, inUse, files } = brand;
  const nav = [
    brand.story && ["story", "Story"],
    brand.mark && ["mark", "Mark"],
    brand.character && ["character", "Character"],
    color && ["color", "Color"],
    type && ["type", "Type"],
    brand.controls && ["controls", "Controls"],
    inUse && ["in-use", "In use"],
    files && ["files", "Files"],
  ].filter(Boolean);

  return (
    <main className={`brand-page brand-page--${brand.slug}`} style={theme}>
      <header className="brand-hero">
        <div>
          <p className="brand-eyebrow">{brand.eyebrow}</p>
          <h1>{brand.title}</h1>
          <p className="brand-hero__intro">{brand.intro}</p>
          <div className="brand-hero__actions">
            <Button appearance="portfolio" href="#files" icon="arrow-down">Get the files</Button>
            <Button appearance="portfolio" variant="secondary" href={brand.figma}>Open in Figma</Button>
          </div>
        </div>
        {portrait}
      </header>

      <nav className="brand-nav" aria-label="On this page">
        {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      {brand.story && (
        <Section id="story" title={brand.story.title} className="brand-story">
          <div className="brand-story__words">{brand.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          {story}
        </Section>
      )}
      {brand.mark && <Section id="mark" title={brand.mark.title} intro={brand.mark.intro}>{mark}<Rules items={brand.mark.rules} /></Section>}
      {brand.character && <Section id="character" title={brand.character.title} intro={brand.character.intro}>{character}<Rules items={brand.character.rules} /></Section>}
      {color && <Color color={color} />}
      {type && <Type type={type} />}
      {brand.controls && <Section id="controls" title={brand.controls.title} intro={brand.controls.intro}>{controls}<Rules items={brand.controls.rules} /></Section>}
      {inUse && (
        <Section id="in-use" title={inUse.title}>
          <ul className="brand-shots">
            {inUse.shots.map((shot) => (
              <li key={shot.src}>
                <Link to={shot.to}>
                  <img src={shot.src} alt={shot.alt} width="1200" height="630" loading="lazy" decoding="async" />
                  <span>{shot.caption}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {files && (
        <Section id="files" title={files.title} intro={files.intro}>
          <ul className="brand-files">
            {downloads.map(({ name, detail, href, file }) => (
              <li key={name}>
                <a href={href} download={file}><span><strong>{name}</strong><span>{detail}</span></span><Icon name="arrow-down" size={20} /></a>
              </li>
            ))}
          </ul>
          <PenLink href={brand.figma}>Open the Figma file<span className="visually-hidden"> (opens in a new tab)</span></PenLink>
        </Section>
      )}
    </main>
  );
}
