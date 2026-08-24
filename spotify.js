const audio = document.getElementById("audio");

const playButton = document.getElementById("playButton");

const progress = document.getElementById("progress");

const volume = document.getElementById("volume");


/* PLAY / PAUSE */

function togglePlay() {

    if (audio.paused) {

        audio.play();

        playButton.innerHTML = "⏸";

    } else {

        audio.pause();

        playButton.innerHTML = "▶";

    }

}


/* PLAY SELECTED SONG */

function selectSong(title, artist, image, music) {

    document.getElementById("mainTitle").innerText = title;

    document.getElementById("mainArtist").innerText = artist;

    document.getElementById("mainImage").src = image;


    document.getElementById("playerTitle").innerText = title;

    document.getElementById("playerArtist").innerText = artist;

    document.getElementById("playerImage").src = image;


    audio.src = music;

    audio.play();

    playButton.innerHTML = "⏸";

}


/* HERO PLAY BUTTON */

function playSong() {

    if (!audio.src) {

        audio.src = "music/song1.mp3";

    }

    audio.play();

    playButton.innerHTML = "⏸";

}


/* PROGRESS BAR */

audio.addEventListener("timeupdate", function () {

    if (audio.duration) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

    }

});


/* SEEK */

progress.addEventListener("input", function () {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


/* VOLUME */

volume.addEventListener("input", function () {

    audio.volume = volume.value;

});


/* SONG ENDED */

audio.addEventListener("ended", function () {

    playButton.innerHTML = "▶";

    progress.value = 0;

});


/* CREATE PLAYLIST */

function createPlaylist() {

    alert("Your playlist has been created!");

}
function openSong(){
    window.location.href="song.html";
}