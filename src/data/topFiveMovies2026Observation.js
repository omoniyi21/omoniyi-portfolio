// Approved essay from Omoniyi’s Blog Notes: wording and emphasis are hers.
// A "## " line is a film; its two loops sit side by side under the name.
export const topFiveMovies2026Source = `My favorite movies this year felt like *a love letter to the craft*. What they share is **care for the art of storytelling**, and the **nerve to trust that the audience will meet them where they are**. Each one held true to filmmaking by reaching back, and each one trusted me to keep up.

## Digger

It quite literally uses the stage to tell a story that makes the audience uncomfortable without them even realizing it. The critics had a lot to say, and I don’t think it was because the movie was bad. It was excellent, a masterclass in using art to carry a message that resonates beyond the moment it was made. I think the critics were shocked at what they saw in the mirror. Art can move us past the theater seat, and this movie actually tried, and critics and audiences just weren’t happy with what it said about them.

## Is God Is

This film started as a play, so its roots were already in the stage. It runs the classic revenge formula, Kill Bill style, but carries a depth today’s thrillers are missing. Two sisters setting out for revenge turns into something much bigger than a fight to the death. It asks what it means to be family, and how evil can be stamped out but still consume you in the process.

## If I Go Will They Miss Me

My true favorite. A close friend in my movie club said “slice of life” once and I haven’t stopped using it since. This movie gives me every excuse to use it. A father comes home from jail to Watts, and we see what his absence did to his children and his wife, all woven through beautiful sound design. Myth and folklore give breath to stories we know from our own lives, and the way it connects to The Odyssey and Greek mythology brought up a feeling that’s still sitting with me. A slice of life that speaks to you the way City of God does, just calmer and more tender.

## The Invite

Another one with theater in its bones. It’s a remake of Cesc Gay’s Spanish film [Sentimental](https://en.wikipedia.org/wiki/The_People_Upstairs_%282020_film%29), which he adapted from his own play, The People Upstairs. It works because everyone brought stage energy to the room. Every character played it like they were trying to reach the person in the back row. The chemistry between Olivia Wilde, Seth Rogen, Penélope Cruz and Edward Norton is palpable, and it gives off the energy of that friend group you always have fun with. By the end, you want an invite to the next dinner party.

## Hope

The most underrated horror movie of the year. It flips the horror tropes on their head and keeps you uncomfortably entranced, because you can’t stop laughing and that horrifies you even more. It shows the depth of a community in danger and challenges you to name the real villain in a story full of them. (Read more about my review [here](https://omoniyialimi.com/observations/commit-to-the-bit))

What I’m taking into my own work: **trust the person on the other side**. User experience is a delicate balance between making things simple and trusting that people will understand the patterns and the world you’ve built.

*These films never over-explained, and they were better for it.*

What were yours?`;

const folder = "/observations/top-5-2026";
const loop = (file, alt, width, height) => ({ src: `${folder}/${file}.webp`, stillSrc: `${folder}/${file}-still.webp`, alt, width, height });

// Two loops per film, in the order they sit on the page.
const pairs = {
  "Digger": [
    loop("digger-1", "A man in a cowboy hat and pale gray suit swinging a wooden club in front of a painted mural in Digger", 480, 270),
    loop("digger-2", "A figure in a cowboy hat, seen from behind, walking down a narrow corridor toward a domed arena full of spectators in Digger", 480, 320),
  ],
  "Is God Is": [
    loop("is-god-is-1", "Two women with long blonde braids putting on lip gloss face to face in Is God Is", 480, 270),
    loop("is-god-is-2", "A woman with long braids and a beaded covering around her scarred face lying in bed while two hands adjust it in Is God Is", 500, 500),
  ],
  "If I Go Will They Miss Me": [
    loop("if-i-go-1", "A boy leaning out of a car window with his hand stretched into the wind, the sky reflected in the glass, in If I Go Will They Miss Me", 540, 350),
    loop("if-i-go-2", "A smiling woman with snakes for hair resting her hand against her cheek in If I Go Will They Miss Me", 540, 350),
  ],
  "The Invite": [
    loop("the-invite-3", "Four people gathered around a coffee table in a lamplit living room, two of them sitting on the floor, in The Invite", 540, 320),
    loop("the-invite-4", "A bearded man in glasses and a woman with braided hair talking with their hands in a hallway in The Invite", 540, 320),
  ],
  "Hope": [
    loop("hope-1", "A bloodied man laughing as he leans out of a moving truck with a rifle in Hope, captioned “What did I say? I told you you’d get fucked!”", 540, 350),
    loop("hope-3", "A woman with blood on her face aiming a rifle over the roof of a police car in Hope", 540, 400),
  ],
};

const blocks = topFiveMovies2026Source.trim().split(/\n\s*\n/).flatMap(text => {
  if (!text.startsWith("## ")) return [{ type: "paragraph", text }];
  const film = text.slice(3);
  return [{ type: "entry", text: film }, { type: "pair", images: pairs[film] }];
});

export const topFiveMovies2026Observation = {
  slug: "top-5-movies-2026", number: "005", status: "published",
  publishedAt: "2026-12-14T07:00:00Z", dateLabel: "December 2026", category: "Design / culture",
  title: "My top 5 movies of 2026",
  excerpt: "Five films that felt like a love letter to the craft, and trusted me to keep up.",
  seoDescription: "Digger, Is God Is, If I Go Will They Miss Me, The Invite and Hope: my five favorite films of 2026, and what they taught me about trusting the person on the other side.",
  // The cover is the first If I Go loop; reduced-motion visitors get its still.
  cardImage: `${folder}/if-i-go-1.webp`, cardImageStill: `${folder}/if-i-go-1-still.webp`,
  cardImageAlt: "A boy leaning out of a car window with his hand stretched into the wind in If I Go Will They Miss Me",
  cardImageWidth: 540, cardImageHeight: 350,
  blocks,
};
