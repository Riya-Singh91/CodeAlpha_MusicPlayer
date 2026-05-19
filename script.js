let songs = [
  {
    name: "Song 1",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/200?1"
  },
  {
    name: "Song 2",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/200?2"
  },
  {
    name: "Song 3",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/200?3"
  },
  {
    name: "Song 4",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://picsum.photos/200?4"
  },

  // 👇 NEW SONGS ADD KARO
  {
    name: "Song 5",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "https://picsum.photos/200?5"
  },
  {
    name: "Song 6",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover: "https://picsum.photos/200?6"
  },
  {
    name: "Song 7",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    cover: "https://picsum.photos/200?7"
  }
];

let index = 0;

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let progress = document.getElementById("progress");
let playlist = document.getElementById("playlist");
let playBtn = document.getElementById("playBtn");
let volume = document.getElementById("volume");
let cover = document.getElementById("cover");

let current = document.getElementById("current");
let duration = document.getElementById("duration");

// Load playlist
function loadPlaylist(filter="") {
  playlist.innerHTML = "";
  songs.forEach((song, i) => {
    if(song.name.toLowerCase().includes(filter.toLowerCase())){
      let div = document.createElement("div");
      div.innerText = song.name;
      div.onclick = () => {
        index = i;
        loadSong();
        audio.play();
      };
      if (i === index) div.classList.add("active");
      playlist.appendChild(div);
    }
  });
}

// Load song
function loadSong() {
  audio.src = songs[index].src;
  title.innerText = songs[index].name;
  cover.src = songs[index].cover;
  loadPlaylist(document.getElementById("search").value);
}

// Play / Pause
function playPause() {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = "⏸";
  } else {
    audio.pause();
    playBtn.innerText = "▶️";
  }
}

// Next / Prev
function nextSong() {
  index = (index + 1) % songs.length;
  loadSong();
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong();
  audio.play();
}

// Auto next
audio.addEventListener("ended", nextSong);

// Progress
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
  current.innerText = formatTime(audio.currentTime);
  duration.innerText = formatTime(audio.duration);
});

// Seek
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// Format time
function formatTime(time) {
  let min = Math.floor(time / 60);
  let sec = Math.floor(time % 60);
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}

// Search
document.getElementById("search").addEventListener("input", (e)=>{
  loadPlaylist(e.target.value);
});

// Dark mode
function toggleMode(){
  document.body.classList.toggle("dark");
}

// Init
loadSong();
volume.value = 0.5;
audio.volume = 0.5;