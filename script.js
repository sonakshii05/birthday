const landing = document.getElementById("landing");
const profiles = document.getElementById("profiles");
const app = document.getElementById("app");
const modal = document.getElementById("episodeModal");
const music = document.getElementById("bgMusic");

let currentProfile = "you";

function goToProfiles() {
  landing.classList.add("hidden");
  profiles.classList.remove("hidden");
}

function selectProfile(profile) {
  currentProfile = profile;
  profiles.classList.add("hidden");
  app.classList.remove("hidden");
}

function backToProfiles() {
  app.classList.add("hidden");
  profiles.classList.remove("hidden");
}

function playMusic() {
  music.paused ? music.play() : music.pause();
}

function openEpisode(id) {
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  document.body.style.position = "fixed";


  document.querySelectorAll(".episode-content")
    .forEach(e => e.classList.remove("active"));

  document
    .querySelector(`.profile-${currentProfile}#${id}`)
    .classList.add("active");
}

function closeEpisode() {
  modal.style.display = "none";
  document.body.style.overflow = "";
  document.body.style.position = "";

}



