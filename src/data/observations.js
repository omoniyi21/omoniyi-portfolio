import { padmeSource } from "./padmeObservation.js";
import { designStartingObservation } from "./designStartingObservation.js";
import { commitToTheBitObservation } from "./commitToTheBitObservation.js";
import { topFiveMovies2026Observation } from "./topFiveMovies2026Observation.js";
import { soundDesignObservation } from "./soundDesignObservation.js";

const paragraphs = [
  "I’ve been working from home for 7.5 years now, and I can say, pretty confidently, that it’s empowered me to live a lifestyle that fits my needs.",
  "There are little things about it that I don’t think I could give up now.",
  "My mornings usually look like waking up at least an hour before “hopping online,” making or grabbing coffee, journaling, then walking my dog. My morning ritual is making a latte with a little honey and salt (always iced), listening to This American Life, The Read, or Good Noticings while I walk Gigi, and eventually making my way to the living room, turning on my fave copaganda show, and heading to the metaphysical office, aka logging on.",
  "There is no commute. No rush to make it in before 9 AM. And, maybe most importantly, I get to indulge in the rituals that keep me sane with little resistance.",
  "It’s the kind of freedom I can only be thankful for, but it’s through experience that I’ve realized how temporary it can feel.",
  "I’ve spent a lot of my career contracting. Which means I’ve gotten very proficient at starting something and somewhere new.",
  "You enter a company where everyone already knows where the latest design files for the very new design system exist. There are 212,453 acronyms you’ve never heard, meetings that you lack context for, people whose names and roles you’re just beginning to remember, and a product with a vast history behind it.",
  "And then you immerse yourself in the project like you would a culture on vacation. You learn it, appreciate it, and eventually add onto it and build it.",
  "This is my favorite part, the novelty of a new environment and what that does for my brain specifically. Newness breeds the idea of possibilities.",
  "I love the discovery phase of any project because you have the freedom to ask as many questions as necessary to understand the task at hand. And with product or UI/UX design, you get to dive into the complexities users face, whether they be good, bad, or ugly. There is something fun about exploring the perspective of another person and formulating new pathways for them to meet their goals.",
  "Eventually, you know why there are separate interfaces for two internal teams. You know who to ask about missing file access and all the painful onboarding woes, and you start to feel like a part of the team.",
  "You forget about the contract.",
  "And then, just about 1.5 years in, you’re approaching the end... just that quickly.",
  "On large project teams over the years, I’ve gotten really good at picking things up in six months or less. And when you get integrated with a team and begin to love the work, it swiftly reminds you that this is “just” a contract. Your objectives have been met, and you will soon be off to a new start.",
  "This variety has made me a better designer.",
  "When you move between environments, you start noticing what changes and, maybe more importantly, what doesn’t. The through line on each team I’ve been on is what makes a great team, and, as cliché as it sounds, willingness to pivot is the biggest indicator I’ve seen that a team will plow through its objectives with little flailing.",
  "I think that’s where a lot of my ability to navigate complexity came from. I’ve had to learn how to arrive somewhere, ask the right questions, understand enough of the system to be useful, and design a meaningful solution to the presented and found problems.",
  "You don’t always get years to figure it out.",
  "Sometimes you get six months to acclimate and a year to execute...",
  "So you learn how to notice.",
  "The freedom is very, very real. I don’t want this to sound like I secretly hate working remotely.",
  "I LOVE working from home.",
  "I like that at 12 noon, I can cook lunch and eat with my dog on the terrace, and at 1 PM, I can be in a meeting discussing how we’ll ship the next upgrades to the design system we set up.",
  "There is value in owning your day and still being empowered to get the work done well and on time.",
  "Some coworkers have only ever known me as the floating OA in a Teams meeting or the young woman with the bob. And somehow, we still manage to support one another offline and chat about our favorite shows, movies, and foods.",
  "Remote work has also given me the ability to spend time with friends & family when they’ve needed my support and I’ve needed theirs. I don’t have to build my entire life around getting to and from a building.",
  "I really, really value that.",
  "But quiet can get quiet.",
  "There are days when I look up from Figma and realize I haven’t spoken in five hours.",
  "The same solitude that lets me disappear into a problem for four hours can also mean I’ve been in this dark cave way past work hours and barely left my desk, let alone my house, all day.",
  "And I think that’s the contradiction I’ve struggled to explain.",
  "I don’t necessarily want water cooler talk back.",
  "But I do miss running over to my coworker’s desk to chat about a work thing real quick, and then going on a tangent about some funny inside work joke from the last office outing.",
  "Those aren’t the same thing.",
  "Now, I see that the socializing briefly between meetings, catching a creative way to solve a problem, or hearing about a place to grab a bite to eat on the weekend doesn’t always translate when your coworker works across the country from you.",
  "I don’t think I am looking for an office experience five days every week. Trust me, I value my WFH time. But I see the value of a hybrid schedule that lets you interact with someone other than your office chair and emotional support animal.",
  "Maybe the thing I’m looking for isn’t an office.",
  "Maybe it’s just camaraderie or a space where there’s a meeting of the minds, as they say.",
  "I think I’ve gotten really good at leaving.",
  "That sounds sadder than I mean it to hahaha.",
  "Contracting taught me how to enter established spaces without needing them to reorganize themselves around me.",
  "How to listen before assessing a problem I assume exists.",
  "How to figure out the real pain point from asking A LOT of questions.",
  "How to earn enough trust that someone will eventually tell me what they are really looking to improve within their team and workflow.",
  "How to make something useful while knowing I may not be there forever.",
  "There’s something valuable in that.",
  "But after 7+ years of doing this, I’ve also started wondering what it would feel like to stay.",
  "Not because I want to trade my freedom for the mundane, but because I think I want to foster an environment where my growth can be witnessed long term.",
  "I want enough time with something to build roots and grow with a team.",
  "Tomorrow morning, I’ll still make my latte with a little honey and a little salt (always iced).",
  "I’ll journal.",
  "I’ll open my laptop at 9 AM CT, probably get completely consumed by my little background show, and get to work haha.",
  "I don’t know if this is the freedom I want to stick to or if I want to change that definition for myself now.",
  "I think I’m just becoming more particular about what I want to build around life.",
  "Maybe permanence isn’t forever. Maybe it’s staying long enough to see something grow.",
];

const notes = {
  19: "I know how to cut meetings down to just the meat; all we need are the important details.",
  37: "who is they",
};

// Add posts here and deploy; publishedAt controls ordering. The original date is month-only.
const padmeParts = padmeSource.trim().split(/\n\s*\n/);
const padmeMedia = [
 { anchor: "(I’m late to the party, I know.)", file: "aretha.gif", alt: "Aretha Franklin arriving with her handbag", width: 281, height: 258 },
 { anchor: "It’s…the headdresses.", file: "headdresses.webp", alt: "A collage of Queen Amidala’s elaborate headdresses and ceremonial gowns", width: 675, height: 1200 },
 { anchor: "There is sensuality.", file: "dress.webp", alt: "Padmé in a flowing pastel dress overlooking the lake on Naboo", width: 736, height: 1125 },
 { anchor: "We meet her saturated in power and we lose her surrounded by softness.", file: "funeral.webp", alt: "Padmé in her blue funeral gown surrounded by flowers", width: 468, height: 650 },
 { anchor: "Pregnancy also changes the way Padmé's wardrobe communicates her sensuality.", before: true, file: "pregnancy.webp", alt: "Padmé wearing a full-length green velvet gown with a purple sash", width: 736, height: 1036 },
];
const padmeBlocks = padmeParts.slice(2).flatMap(text => {
 const block = text.startsWith("## ") ? { type: "heading", text: text.slice(3) } : { type: "paragraph", text };
 const media = padmeMedia.find(item => text.includes(item.anchor));
 if (!media) return [block];
 const image = { type: "image", src: `/observations/padme/${media.file}`, alt: media.alt, width: media.width, height: media.height };
 return media.before ? [image, block] : [block, image];
});
export const observations = [soundDesignObservation, topFiveMovies2026Observation, commitToTheBitObservation, designStartingObservation, {
 slug: "padme-was-a-baddie-in-a-dystopia", number: "002", status: "published",
 publishedAt: "2026-09-27T00:00:00Z", dateLabel: "September 2026", category: "Design / culture",
 title: padmeParts[0].replace(/^# /, ""), excerpt: padmeParts[1],
 // Looping covers are Omoniyi's GIFs as WebP; reduced-motion visitors get the still.
 cardImageFocus: "6%", cardImageWidth: 540, cardImageHeight: 500,
 cardImage: "/observations/covers/padme-loop.webp", cardImageStill: "/observations/covers/padme-loop-still.webp",
 cardImageAlt: "Padmé in a white wrapped top and silver headpiece, looking off across the desert",
 blocks: padmeBlocks,
}, {
 slug: "remote-life-contract-work", number: "001", status: "published",
 publishedAt: "2026-08-01T00:00:00Z", dateLabel: "August 2026", category: "Work / practice",
 title: "Working from home gave me the kind of life I love. Contract work made it feel temporary.",
 excerpt: "A field note on the freedom of remote work, acclimating quickly, the people we miss between meetings, and what permanence might mean now.",
 cardImageWidth: 480, cardImageHeight: 268,
 cardImage: "/observations/covers/remote-work.webp", cardImageAlt: "A woman smiling in a sunlit room",
 paragraphs, notes,
}];
export function getPublishedObservations(posts = observations, now = Date.now()) {
 return posts.filter(post => post.status === "published" && Number.isFinite(Date.parse(post.publishedAt)) && Date.parse(post.publishedAt) <= now)
 .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug));
}
