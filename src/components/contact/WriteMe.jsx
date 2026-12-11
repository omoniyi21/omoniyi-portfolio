import { Link } from "react-router-dom";
import { BrandIcon, Icon } from "../shared/icons/Icon";
import RecommendationForm from "./RecommendationForm";
import ThinkingSD from "../../assets/branding/sd-variants/sd-thinking.webp";
import "./contact.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/omoniyi-alimi-08428782";

export default function WriteMe() {
  return (
    <section className="write-me" id="contact" aria-labelledby="write-me-title">
      <div className="write-me__intro">
        <img className="write-me__stardust" src={ThinkingSD} alt="Stardust thinking" loading="lazy" decoding="async" />
        <h2 id="write-me-title">let’s chat?</h2>
        <p>Tell me what you’re inspired by or building. I love hearing what people are excited about.</p>
        <p>
          Open to senior product design roles, and to fractional or contract work through{" "}
          <Link to="/studio">Omoniyi Studio</Link>.
        </p>
        <ul className="write-me__links" aria-label="Contact links">
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <BrandIcon name="linkedin" size={18} />
              <span>LinkedIn</span>
              <Icon name="arrow-up-right" size={16} strokeWidth={1.25} />
            </a>
          </li>
          <li>
            <a href="mailto:contact@omoniyialimi.com">
              <Icon name="mail" size={18} />
              <span>contact@omoniyialimi.com</span>
            </a>
          </li>
        </ul>
      </div>
      <RecommendationForm />
    </section>
  );
}
