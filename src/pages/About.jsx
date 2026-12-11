import portrait from "../assets/images/portfolio-personal-effects-assets/png/candid-pic-me.webp";
import filmStrip from "../assets/images/about/film-strip.webp";
import CurrentFavoritesForm from "../components/contact/CurrentFavoritesForm";
import CurrentFavoritesSlider from "../components/personal-effects/CurrentFavoritesSlider";
import PenLink from "../components/shared/paper/PenLink";

export default function About() {
  return (
    <main className="about-page">
      <article className="about-card">
        <div className="about-card__story">
          <div className="about-card__intro">
            <h1>I spend a lot of time trying to understand how things work.</h1>
            <p className="about-card__note">Products, systems, stories, and everything in between.</p>
            <h2>Hi, I’m Omoniyi.</h2>
            <p>For more than nine years, I’ve partnered with government agencies, healthcare organizations, and enterprise teams to modernize legacy systems and make people’s work a little easier.</p>
            <p>I’m drawn to complicated environments with a lot of moving parts. I ask questions, listen closely, and look beneath the obvious problem. I map how people, information, decisions, and constraints relate. Then I connect the pieces into something coherent.</p>
            <p>My work includes product strategy, research, interaction design, prototyping, accessibility, and design systems. But my greatest talent might be world building.</p>
          </div>

          <div className="about-card__pictures">
            <img src={portrait} alt="Omoniyi seated in front of a colorful bookshelf" />
            <img className="about-card__strip" src={filmStrip} alt="A film strip of recent snapshots: a city skyline at night, a forest trail, and a fluffy white dog" />
            <p className="about-card__note">I’m usually collecting something: a reference, a theory, a detail.</p>
            <blockquote className="about-card__quote">
              <p>Good UX isn’t decoration. It’s hospitality.</p>
            </blockquote>
          </div>

          <div className="about-card__more">
            <h2>Finding beauty in scale</h2>
            <p>World building always starts with discovery. Sometimes that means untangling a messy enterprise workflow. Sometimes, it means falling down a rabbit hole about why a product feels so intuitive. Other times, it means finishing a movie and immediately needing to talk about what I think the ending actually meant.</p>
            <p>My thoughts rarely move in a straight line. One question opens ten more. A movie reminds me of a book. A city changes how I think about home. A beautifully designed object makes me wonder why some things simply feel right.</p>
            <p className="about-card__note">That’s probably why product design fits me so well.</p>
            <h2>The worlds beyond work</h2>
            <p>I appreciate things that feel intentional. A beautifully designed chair. An interesting building. A great pair of books. A home that makes people want to stay. A product that quietly solves a problem without asking for attention.</p>
            <p>There’s also a good chance I’m watching something. Right now, I’m completely invested in FROM and always down to trade theories. One of my favorite recent watches is I Love Boosters. I love stories that stay with you.</p>
            <p>I’m also into fashion, travel, photography, architecture, books, and finding inspiration in unexpected places. I’m happiest learning something complicated, or spending time with people I love.</p>
            <p className="about-card__note">Thoughtfully made. Deeply lived. Spacious enough to remain curious.</p>
          </div>
        </div>

        <div className="about-card__favorites">
          <CurrentFavoritesSlider />
          <CurrentFavoritesForm />
        </div>

        <PenLink className="about-card__next" to="/work">see my work</PenLink>
      </article>
    </main>
  );
}
