function Playlist(name) {
  this.name = name;
  this.songs = [];
  this.currentSong = null;
}
// This function defines the name of the playlist.
// Details how many songs are featured in the playlist and the track that is currently playing.

Playlist.prototype.addSong = function(songTitle) {
  this.songs.push(songTitle);
};
// This method focuses on what song to include into the playlist.
// Acts as potential tracks for the user to include.

Playlist.prototype.playFirst = function() {
  if (this.songs.length > 0) {
    this.currentSong = this.songs[0];
    console.log("Now playing:", this.currentSong);
  }
};
// This method focuses on what song to play first within the playlist.
// Acts as a potential first track to play upon starting.

Playlist.prototype.skipSong = function() {
  if (this.songs.length > 1) {
    this.songs.shift();
    this.currentSong = this.songs[0];
    console.log("Skipped! Now playing:", this.currentSong);
  } else {
    console.log("No more songs to skip.");
  }
};
// This method focuses on a song that can be skipped within the playlist.
// Acts as a potential track that can skipped.
// Alternatively, it serves as a limit to how many songs are left within the playlist and what can not be played.  

Playlist.prototype.listSongs = function() {
  console.log("Playlist:", this.name);
  console.log("Songs:", this.songs.join(", "));
};
// This method keeps track of how many songs are featured in the playlist.

let myMix = new Playlist("My Chill Mix");
myMix.addSong("Lofi Study");
myMix.addSong("Chillhop Beats");
myMix.addSong("Evening Jazz");
myMix.playFirst();
myMix.skipSong();
myMix.listSongs();

/* Playlist.prototype.skipSong = function() should avoid having .shift() as it can permamently delete songs from the playlist array. Instead, the proper fix would be:
Playlist.prototype.skipSong = function() {
  if (this.currentIndex < this.songs.length - 1) {
    this.currentIndex++;
    console.log("Skipped! Now playing:", this.songs[this.currentIndex]);
  } else {
    console.log("No more songs to skip. You've reached the end of the playlist.");
  }
}; */

Playlist.prototype.previousSong = function() {
  if (this.currentIndex > 0) {
    this.currentIndex--;
    console.log("Went back! Now playing:", this.songs[this.currentIndex]);
  } else {
    console.log("You are already at the beginning of the playlist.");
  }
};

myMix.previousSong();