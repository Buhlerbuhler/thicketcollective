// Simple data model for the collective

const ARTISTS = [
  {
    id: "adam",
    name: "Adam Buhler",
    role: "words / photos / collage",
    bio: "Works in the space between prairie quiet and digital noise. Poems, bird images, layered textures.",
    works: [
      {
        title: "In Remembrance Of",
        year: "2025",
        type: "poem",
        body: `this is where the light bends
over the kitchen table
over the chipped mug
over the breath you thought
no one heard

someone is always listening
even when it is only you
ten years from now
finding this line again`
      },
      {
        title: "Black-Capped Study",
        year: "2024",
        type: "image",
        body: `<img src="https://via.placeholder.com/800x400?text=Bird+Photo" alt="Bird photo placeholder">`
      }
    ]
  },
  {
    id: "nova",
    name: "Nova Reyes",
    role: "sound / noise / loops",
    bio: "Builds small sound worlds from phone recordings, guitar fragments, and room tone.",
    works: [
      {
        title: "Loop For Empty Gym",
        year: "2023",
        type: "audio",
        body: `<audio controls src="path-to-audio-file.mp3"></audio>
<p class="mono" style="font-size:11px;margin-top:4px;">headphones recommended</p>`
      },
      {
        title: "Notes On Feedback",
        year: "2023",
        type: "text",
        body: "Short fragment series about feedback, error, and the moment right before everything clips red."
      }
    ]
  },
  {
    id: "rue",
    name: "Rue Kim",
    role: "collage / print",
    bio: "Cuts, stacks, and reorders printed matter. Works often begin on the photocopier.",
    works: [
      {
        title: "Mall Map Study",
        year: "2022",
        type: "image",
        body: `<img src="https://via.placeholder.com/700x360?text=Collage+Placeholder" alt="Collage placeholder">`
      },
      {
        title: "Instruction Manual",
        year: "2022",
        type: "poem",
        body: `step 1: keep everything
step 2: cut everything
step 3: trust that what falls
off the table
was never the point`
      }
    ]
  }
];

// Render functions

function renderArtistNav(artists) {
  const nav = document.getElementById("artist-nav");
  nav.innerHTML = "";

  artists.forEach((artist, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = artist.name;
    button.dataset.artistId = artist.id;
    if (index === 0) button.classList.add("active");
    li.appendChild(button);
    nav.appendChild(li);
  });
}

function renderArtistContent(artist) {
  const container = document.getElementById("artist-content");
  if (!artist) {
    container.innerHTML = "<p class='mono'>no artist selected.</p>";
    return;
  }

  const worksHtml = artist.works
    .map(work => {
      const bodyClass =
        work.type === "poem" ? "work-body poem" : "work-body";

      return `
        <article class="work">
          <div class="work-header">
            <h3 class="work-title">${work.title}</h3>
            <div class="work-meta mono">${work.year}</div>
          </div>
          <div class="work-type mono">${work.type}</div>
          <div class="${bodyClass}">
            ${work.body}
          </div>
        </article>
      `;
    })
    .join("");

  container.innerHTML = `
    <section class="artist-meta">
      <h2 class="artist-name">${artist.name}</h2>
      <p class="artist-role mono">${artist.role}</p>
      <p class="artist-bio">${artist.bio}</p>
    </section>

    <section class="work-list">
      ${worksHtml}
    </section>
  `;
}

function attachNavHandlers() {
  const nav = document.getElementById("artist-nav");
  nav.addEventListener("click", event => {
    if (event.target.tagName.toLowerCase() !== "button") return;

    const id = event.target.dataset.artistId;
    const artist = ARTISTS.find(a => a.id === id);
    if (!artist) return;

    // update active state
    nav.querySelectorAll("button").forEach(btn =>
      btn.classList.toggle("active", btn === event.target)
    );

    renderArtistContent(artist);
  });
}

// Init

function init() {
  if (!ARTISTS.length) return;
  renderArtistNav(ARTISTS);
  renderArtistContent(ARTISTS[0]);
  attachNavHandlers();
}

document.addEventListener("DOMContentLoaded", init);
