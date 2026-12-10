(() => {
  "use strict";
  const games = {
    sonic1: {
      name:"Sonic 1 Forever", era:"THE ORIGINAL ADVENTURE", artTitle:"SONIC", artSubtitle:"THE HEDGEHOG · FOREVER",
      lead:"The beginning of a legend. Race across colorful zones, take on Dr. Eggman, and rescue the animals of South Island.",
      description:"Sonic's first adventure gets a refreshed fan-made presentation in Sonic 1 Forever. Dash through iconic landscapes, master loop-de-loops, collect rings, and stop Eggman's machine-filled plans.",
      highlights:["Explore the classic zones of the original Sonic adventure.","Collect rings and hunt for the Chaos Emeralds.","A browser-playable fan project based on the original game."],
      notes:"This is a community-made project, not an official SEGA release. The game opens on its own site in a new tab.",
      tags:["CLASSIC PLATFORMER","SOUTH ISLAND","FAN PROJECT"], url:"https://s1f.t4ctica1yt.workers.dev/"
    },
    sonic2: {
      name:"Sonic 2 Absolute", era:"THE TWO-PLAYER LEGEND", artTitle:"SONIC 2", artSubtitle:"ABSOLUTE",
      lead:"The high-speed sequel is back. Team up with Tails, explore new zones, and stop the Death Egg from reaching orbit.",
      description:"Sonic 2 Absolute is a fan-made browser version inspired by Sonic the Hedgehog 2. Take on familiar stages, discover hidden routes, and race toward the ultimate showdown.",
      highlights:["Run through memorable zones from Sonic 2.","Play as Sonic and enjoy the classic Tails team-up.","Find special stages and pursue the Chaos Emeralds."],
      notes:"This is a community-made project, not an official SEGA release. The game opens on its own site in a new tab.",
      tags:["CLASSIC PLATFORMER","SONIC & TAILS","FAN PROJECT"], url:"https://s2a.t4ctica1yt.workers.dev/"
    },
    soniccd: {
      name:"Sonic CD", era:"PAST · PRESENT · FUTURE", artTitle:"SONIC", artSubtitle:"CD · TIME TRAVEL",
      lead:"A mysterious world. Four timelines. One hedgehog. Race through time to save Little Planet from Eggman's twisted future.",
      description:"Sonic CD brings its time-travel adventure to the collection. Find the past signposts, build up speed, and travel between the past, present, and future to change the fate of each zone.",
      highlights:["Travel between past, present, and future versions of stages.","Search for the Time Stones and hidden secrets.","Experience the Little Planet adventure in your browser."],
      notes:"This launcher opens the independently hosted Sonic CD web port. It is not an official SEGA service.",
      tags:["TIME TRAVEL","LITTLE PLANET","WEB PORT"], url:"https://hedgeplays2.github.io/Sonic-CD-Web/"
    },
    sonic3: {
      name:"Sonic 3 A.I.R.", era:"THE ISLAND ADVENTURE", artTitle:"SONIC 3", artSubtitle:"A.I.R. · ANGELS ISLAND REVISITED",
      lead:"Return to Angel Island for an enhanced take on Sonic 3 & Knuckles, with modern features and a huge island to explore.",
      description:"Sonic 3 A.I.R. (Angel Island Revisited) is a community-developed enhancement project for Sonic 3 & Knuckles. This browser version provides a way to launch the project, subject to its own setup requirements.",
      highlights:["Explore the combined Sonic 3 & Knuckles adventure.","Enjoy modern enhancements created by the A.I.R. team.","Use the original game's content with the required setup."],
      notes:"You must provide your own original Sonic 3 & Knuckles ROM. This launcher does not host or distribute game data. The browser version may have its own device and setup limitations.",
      tags:["ANGEL ISLAND","ENHANCED PROJECT","OWN ROM REQUIRED"], url:"https://projects.sappharad.com/s3air_ios/20260328_beta/sonic3air_web.html",
      footnote:"Reminder: you must provide your own original Sonic 3 & Knuckles ROM. This launcher does not provide game data."
    }
  };

  const detail = document.getElementById("game-detail");
  const detailTitle = document.getElementById("detail-title");
  const detailEra = document.getElementById("detail-era");
  const detailLead = document.getElementById("detail-lead");
  const detailDescription = document.getElementById("detail-description");
  const detailHighlights = document.getElementById("detail-highlights");
  const detailNotes = document.getElementById("detail-notes");
  const detailMeta = document.getElementById("detail-meta");
  const detailArtTitle = document.getElementById("detail-art-title");
  const detailArtSubtitle = document.getElementById("detail-art-subtitle");
  const launchDialog = document.getElementById("launch-dialog");
  const launchTitle = document.getElementById("launch-title");
  const launchNote = document.getElementById("launch-note");
  const launchFootnote = document.getElementById("launch-footnote");
  const launchConfirm = document.getElementById("launch-confirm");
  const settingsDialog = document.getElementById("settings-dialog");
  let selectedGame = null;

  function showLaunch(game) {
    if (!game) return;
    selectedGame = game;
    launchTitle.textContent = game.name;
    launchNote.textContent = game.name + " will open in a new tab.";
    launchFootnote.textContent = game.footnote || "If the new tab does not open, allow pop-ups for this site.";
    launchConfirm.href = game.url;
    launchDialog.showModal();
  }

  function openDetail(id) {
    const game = games[id];
    if (!game) return;
    detail.className = "game-detail section-wrap theme-" + id;
    detailTitle.textContent = game.name;
    detailEra.textContent = game.era;
    detailLead.textContent = game.lead;
    detailDescription.textContent = game.description;
    detailNotes.textContent = game.notes;
    detailArtTitle.textContent = game.artTitle;
    detailArtSubtitle.textContent = game.artSubtitle;
    detailMeta.replaceChildren(...game.tags.map(tag => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      return chip;
    }));
    detailHighlights.replaceChildren(...game.highlights.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));
    document.getElementById("detail-play").onclick = () => showLaunch(game);
    document.body.classList.add("detail-open");
    detail.hidden = false;
    window.scrollTo({top:0,behavior:document.body.classList.contains("reduce-motion")?"auto":"smooth"});
    history.replaceState(null,"","#game-" + id);
  }

  function closeDetail() {
    document.body.classList.remove("detail-open");
    detail.hidden = true;
    history.replaceState(null,"",location.pathname + location.search);
    document.getElementById("collection").scrollIntoView({behavior:document.body.classList.contains("reduce-motion")?"auto":"smooth"});
  }

  document.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest("[data-launch]")) return;
      openDetail(card.dataset.game);
    });
    card.setAttribute("tabindex","0");
    card.setAttribute("role","button");
    card.setAttribute("aria-label","View details for " + games[card.dataset.game].name);
    card.addEventListener("keydown",event=>{
      if(event.key==="Enter"||event.key===" "){event.preventDefault();openDetail(card.dataset.game);}
    });
  });
  document.querySelectorAll("[data-launch]").forEach(button => button.addEventListener("click",event=>{
    event.stopPropagation();
    showLaunch(games[button.dataset.launch]);
  }));
  document.getElementById("detail-back").addEventListener("click",closeDetail);

  document.getElementById("launch-close").addEventListener("click",()=>launchDialog.close());
  document.getElementById("launch-cancel").addEventListener("click",()=>launchDialog.close());
  launchConfirm.addEventListener("click",()=>launchDialog.close());

  document.getElementById("settings-open").addEventListener("click",()=>settingsDialog.showModal());
  document.getElementById("settings-close").addEventListener("click",()=>settingsDialog.close());
  document.getElementById("settings-done").addEventListener("click",()=>settingsDialog.close());

  const reduceMotion=document.getElementById("reduce-motion");
  const compactCards=document.getElementById("compact-cards");
  try{
    reduceMotion.checked=localStorage.getItem("sow-reduce-motion")==="true";
    compactCards.checked=localStorage.getItem("sow-compact-cards")==="true";
  }catch(_){}
  function applySettings(){
    document.body.classList.toggle("reduce-motion",reduceMotion.checked);
    document.body.classList.toggle("compact",compactCards.checked);
    try{
      localStorage.setItem("sow-reduce-motion",String(reduceMotion.checked));
      localStorage.setItem("sow-compact-cards",String(compactCards.checked));
    }catch(_){}
  }
  reduceMotion.addEventListener("change",applySettings);
  compactCards.addEventListener("change",applySettings);
  applySettings();

  const search=document.getElementById("game-search");
  const cards=[...document.querySelectorAll(".game-card")];
  const noResults=document.getElementById("no-results");
  search.addEventListener("input",()=>{
    const query=search.value.trim().toLowerCase();
    let visible=0;
    cards.forEach(card=>{
      const match=(card.dataset.search+" "+card.textContent).toLowerCase().includes(query);
      card.hidden=!match;
      if(match)visible++;
    });
    noResults.hidden=visible!==0;
  });
  [launchDialog,settingsDialog].forEach(dialog=>dialog.addEventListener("click",event=>{
    if(event.target===dialog)dialog.close();
  }));
  if(location.hash.startsWith("#game-")){
    const id=location.hash.slice(6);
    if(games[id])openDetail(id);
  }
})();