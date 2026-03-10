/**
 * @typedef Player
 * @property {number} id
 * @property {string} name
 * @property {string} breed
 * @property {string} status
 * @property {string} imageUrl
 * @property {number} teamId
 */

// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2601-FTB-CT-WEB-PT-SEANMOROZ"; // Make sure to change this!
const RESOURCE = "/players";
const API = BASE + COHORT + RESOURCE;

let players = [];
let selectedPlayer;

async function getPlayers() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    players = result.data.players;
    render();
  } catch (e) {
    console.error(e);
  }
}

async function getPlayer(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedPlayer = result.data.player;
    render();
  } catch (e) {
    console.error(e);
  }
}

/**
 * @param {Player} name - The player to invite
 */
async function addPlayer(player) {
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(player),
    });
    await getPlayers();
  } catch (e) {
    console.error(e);
  }
}
/**
 * @param {string | number} id
 */
async function removePlayer(id) {
  try {
    await fetch(API + "/" + id, {
      method: "DELETE",
    });
    selectedPlayer = undefined;
    await getPlayers();
  } catch (e) {
    console.error(e);
  }
}

function PlayerListItem(player) {
  const $li = document.createElement("li");
  $li.innerHTML = `
    <a href="#selected">${player.name}</a>
  `;
  $li.addEventListener("click", () => getPlayer(player.id));
  return $li;
}

function PlayerList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("playerLineUp");

  const $players = players.map(PlayerListItem);
  $ul.replaceChildren(...$players);

  return $ul;
}

function PlayerDetails() {
  if (!selectedPlayer) {
    const $p = document.createElement("p");
    $p.textContent = "Please select a player to learn more.";
    return $p;
  }

  const $player = document.createElement("section");
  $player.classList.add("player");
  $player.innerHTML = `
    <figure>
      <img alt=${selectedPlayer.name} src=${selectedPlayer.imageUrl} />
    </figure>
    <p>Name ${selectedPlayer.name}</p>
    <p>ID ${selectedPlayer.id}</p>
    <p>Breed ${selectedPlayer.breed}</p>
    <p>Team ${selectedPlayer.teamId}</p>
    <p>Status ${selectedPlayer.status}</p>
    <button>Remove from roster</button>
  `;

  const $delete = $player.querySelector("button");
  $delete.addEventListener("click", () => removePlayer(selectedPlayer.id));

  return $player;
}

function NewPlayerForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Name
      <input name="name" required />
    </label>
    <label>
      Breed
      <input name ="breed" required/>
    </label>
    <label>
      Status
      <input name ="status" required/>
    </label>
    <button>Invite Puppy</button>
  `;

  $form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData($form);
    addPlayer({
      name: data.get("name"),
      description: data.get("description"),
      //imageUrl: data.get("imageUrl"),
    });
  });

  return $form;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Puppy Bowl</h1>
    <main>
      <section>
        <PlayerList></PlayerList>
        <h3>Invite a Puppy</h3>
        <NewPlayerForm></NewPlayerForm>
      </section>
      <section id="selected">
        <PlayerDetails></PlayerDetails>
      </section>
    </main>
  `;
  $app.querySelector("PlayerList").replaceWith(PlayerList());
  $app.querySelector("NewPlayerForm").replaceWith(NewPlayerForm());
  $app.querySelector("PlayerDetails").replaceWith(PlayerDetails());
}

async function init() {
  await getPlayers();
  render();
}

init();
