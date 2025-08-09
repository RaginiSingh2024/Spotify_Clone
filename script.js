// Spotify Clone JavaScript
// Main application class to manage all functionality

class SpotifyClone {
    constructor() {
        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.isShuffled = false;
        this.isRepeated = false;
        this.volume = 0.7;
        this.songs = [];
        this.filteredSongs = [];
        
        // DOM elements
        this.audioPlayer = document.getElementById('audioPlayer');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.repeatBtn = document.getElementById('repeatBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.progressSlider = document.getElementById('progressSlider');
        this.progressFill = document.getElementById('progressFill');
        this.currentTimeDisplay = document.getElementById('currentTime');
        this.totalTimeDisplay = document.getElementById('totalTime');
        this.currentSongTitle = document.getElementById('currentSongTitle');
        this.currentArtist = document.getElementById('currentArtist');
        this.currentAlbumArt = document.getElementById('currentAlbumArt');
        this.songsList = document.getElementById('songsList');
        this.searchInput = document.getElementById('searchInput');
        this.likeBtn = document.getElementById('likeBtn');
        
        this.initializeApp();
    }

    // Initialize the application
    initializeApp() {
        this.loadSampleSongs();
        this.setupEventListeners();
        this.updatePlayerDisplay();
        this.renderSongsList();
        this.setVolume(this.volume);
    }

    // Load sample songs with real music
    loadSampleSongs() {
        this.songs = [
            // Arijit Singh Songs
            {
                id: 1,
                title: "Tum Hi Ho",
                artist: "Arijit Singh",
                album: "Aashiqui 2",
                duration: "4:22",
                albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 2,
                title: "Kesariya",
                artist: "Arijit Singh",
                album: "Brahmastra",
                duration: "4:28",
                albumArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 3,
                title: "Agar Tum Saath Ho",
                artist: "Arijit Singh & Alka Yagnik",
                album: "Tamasha",
                duration: "5:41",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 4,
                title: "Raabta",
                artist: "Arijit Singh",
                album: "Agent Vinod",
                duration: "4:02",
                albumArt: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 5,
                title: "Gerua",
                artist: "Arijit Singh & Antara Mitra",
                album: "Dilwale",
                duration: "5:45",
                albumArt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 6,
                title: "Ae Dil Hai Mushkil",
                artist: "Arijit Singh",
                album: "Ae Dil Hai Mushkil",
                duration: "4:29",
                albumArt: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 7,
                title: "Chaleya",
                artist: "Arijit Singh & Shilpa Rao",
                album: "Jawan",
                duration: "3:20",
                albumArt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 8,
                title: "Heeriye",
                artist: "Jasleen Royal & Arijit Singh",
                album: "Heeriye",
                duration: "3:14",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 9,
                title: "Phir Aur Kya Chahiye",
                artist: "Arijit Singh",
                album: "Zara Hatke Zara Bachke",
                duration: "4:26",
                albumArt: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 10,
                title: "O Bedardeya",
                artist: "Pritam & Arijit Singh",
                album: "Tu Jhoothi Main Makkaar",
                duration: "4:47",
                albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            // Lata Mangeshkar Songs
            {
                id: 11,
                title: "Lag Ja Gale",
                artist: "Lata Mangeshkar",
                album: "Woh Kaun Thi",
                duration: "4:17",
                albumArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 12,
                title: "Aap Ki Nazron Ne Samjha",
                artist: "Lata Mangeshkar",
                album: "Anpadh",
                duration: "3:21",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 13,
                title: "Tere Bina Zindagi Se",
                artist: "Lata Mangeshkar & Kishore Kumar",
                album: "Aandhi",
                duration: "5:45",
                albumArt: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 14,
                title: "Kabhi Kabhi Mere Dil Mein",
                artist: "Lata Mangeshkar & Mukesh",
                album: "Kabhi Kabhie",
                duration: "4:58",
                albumArt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 15,
                title: "Pyar Hua Ikrar Hua",
                artist: "Lata Mangeshkar & Manna Dey",
                album: "Shree 420",
                duration: "4:21",
                albumArt: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 16,
                title: "Dil To Pagal Hai",
                artist: "Lata Mangeshkar & Udit Narayan",
                album: "Dil To Pagal Hai",
                duration: "5:10",
                albumArt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 17,
                title: "Ajeeb Dastaan Hai Yeh",
                artist: "Lata Mangeshkar",
                album: "Dil Apna Aur Preet Parai",
                duration: "4:15",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 18,
                title: "Tere Liye",
                artist: "Lata Mangeshkar & Hemant Kumar",
                album: "Guide",
                duration: "5:30",
                albumArt: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            // Guru Randhawa Songs
            {
                id: 19,
                title: "Lahore",
                artist: "Guru Randhawa",
                album: "Lahore",
                duration: "3:13",
                albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 20,
                title: "High Rated Gabru",
                artist: "Guru Randhawa",
                album: "High Rated Gabru",
                duration: "3:15",
                albumArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 21,
                title: "Patola",
                artist: "Guru Randhawa & Bohemia",
                album: "Patola",
                duration: "3:32",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 22,
                title: "Suit Suit",
                artist: "Guru Randhawa & Arjun",
                album: "Suit Suit",
                duration: "3:15",
                albumArt: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 23,
                title: "Made In India",
                artist: "Guru Randhawa",
                album: "Made In India",
                duration: "3:25",
                albumArt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 24,
                title: "Ban Ja Rani",
                artist: "Guru Randhawa",
                album: "Ban Ja Rani",
                duration: "3:18",
                albumArt: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 25,
                title: "Slowly Slowly",
                artist: "Guru Randhawa & Pitbull",
                album: "Slowly Slowly",
                duration: "3:06",
                albumArt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 26,
                title: "Ishare Tere",
                artist: "Guru Randhawa",
                album: "Ishare Tere",
                duration: "3:22",
                albumArt: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 27,
                title: "Tere Te",
                artist: "Guru Randhawa",
                album: "Tere Te",
                duration: "3:28",
                albumArt: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            },
            {
                id: 28,
                title: "Yaar Mod Do",
                artist: "Guru Randhawa",
                album: "Yaar Mod Do",
                duration: "3:18",
                albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center",
                audioUrl: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                liked: false
            }
        ];
        
        this.filteredSongs = [...this.songs];
    }

    // Setup all event listeners
    setupEventListeners() {
        // Player controls
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.prevBtn.addEventListener('click', () => this.playPrevious());
        this.nextBtn.addEventListener('click', () => this.playNext());
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        this.likeBtn.addEventListener('click', () => this.toggleLike());

        // Progress and volume controls
        this.progressSlider.addEventListener('input', (e) => this.seekTo(e.target.value));
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));

        // Audio events
        this.audioPlayer.addEventListener('timeupdate', () => this.updateProgress());
        this.audioPlayer.addEventListener('ended', () => this.handleSongEnd());
        this.audioPlayer.addEventListener('loadedmetadata', () => this.updateTotalTime());

        // Search functionality
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        


        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));

        // Navigation
        document.querySelectorAll('.nav-item a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(e.target.closest('.nav-item').querySelector('a').getAttribute('href'));
            });
        });
    }

    // Toggle play/pause
    togglePlayPause() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    // Play current song
    play() {
        if (this.songs.length === 0) return;
        
        const currentSong = this.songs[this.currentSongIndex];
        
        // Try to play actual audio first
        this.audioPlayer.src = currentSong.audioUrl;
        
        this.audioPlayer.play().then(() => {
            // Real audio is playing
            this.isPlaying = true;
            this.updatePlayPauseButton();
            this.updateCurrentSongDisplay();
            this.highlightCurrentSong();
            this.stopProgressSimulation(); // Don't simulate if real audio is playing
        }).catch(error => {
            console.log('Audio playback failed, using demo mode:', error);
            // Fallback to demo mode if audio fails
            this.isPlaying = true;
            this.updatePlayPauseButton();
            this.updateCurrentSongDisplay();
            this.highlightCurrentSong();
            this.startProgressSimulation();
            this.showDemoMessage();
        });
    }

    // Pause current song
    pause() {
        this.audioPlayer.pause();
        this.stopProgressSimulation();
        this.isPlaying = false;
        this.updatePlayPauseButton();
    }

    // Play next song
    playNext() {
        if (this.songs.length === 0) return;
        
        this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
        this.play();
    }

    // Play previous song
    playPrevious() {
        if (this.songs.length === 0) return;
        
        this.currentSongIndex = this.currentSongIndex === 0 
            ? this.songs.length - 1 
            : this.currentSongIndex - 1;
        this.play();
    }

    // Toggle shuffle
    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        this.shuffleBtn.classList.toggle('active', this.isShuffled);
        
        if (this.isShuffled) {
            this.shufflePlaylist();
        } else {
            this.restorePlaylistOrder();
        }
    }

    // Toggle repeat
    toggleRepeat() {
        this.isRepeated = !this.isRepeated;
        this.repeatBtn.classList.toggle('active', this.isRepeated);
    }

    // Toggle like for current song
    toggleLike() {
        if (this.songs.length === 0) return;
        
        const currentSong = this.songs[this.currentSongIndex];
        currentSong.liked = !currentSong.liked;
        
        // Update like button
        this.likeBtn.classList.toggle('liked', currentSong.liked);
        this.likeBtn.innerHTML = currentSong.liked 
            ? '<i class="fas fa-heart"></i>' 
            : '<i class="far fa-heart"></i>';
    }

    // Seek to specific time in song
    seekTo(value) {
        if (this.filteredSongs.length === 0) return;
        
        if (this.audioPlayer.duration && !isNaN(this.audioPlayer.duration)) {
            // Real audio is loaded, use actual seeking
            const seekTime = (value / 100) * this.audioPlayer.duration;
            this.audioPlayer.currentTime = seekTime;
        } else {
            // Fallback to demo mode seeking
            const currentSong = this.filteredSongs[this.currentSongIndex];
            const durationInSeconds = this.parseDuration(currentSong.duration);
            const seekTime = (value / 100) * durationInSeconds;
            
            this.currentTimeDisplay.textContent = this.formatTime(seekTime);
            this.progressFill.style.width = `${value}%`;
            this.progressSlider.value = value;
        }
    }

    // Set volume
    setVolume(value) {
        this.volume = value;
        this.audioPlayer.volume = value;
        this.volumeSlider.value = value * 100;
        
        // Update volume icon
        const volumeBtn = document.getElementById('volumeBtn');
        if (value === 0) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else if (value < 0.5) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
        } else {
            volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    }

    // Update progress bar
    updateProgress() {
        if (this.audioPlayer.duration && !isNaN(this.audioPlayer.duration)) {
            const progress = (this.audioPlayer.currentTime / this.audioPlayer.duration) * 100;
            this.progressFill.style.width = `${progress}%`;
            this.progressSlider.value = progress;
            this.currentTimeDisplay.textContent = this.formatTime(this.audioPlayer.currentTime);
        }
    }

    // Update total time display
    updateTotalTime() {
        if (this.audioPlayer.duration && !isNaN(this.audioPlayer.duration)) {
            this.totalTimeDisplay.textContent = this.formatTime(this.audioPlayer.duration);
        } else if (this.songs.length > 0) {
            const currentSong = this.songs[this.currentSongIndex];
            this.totalTimeDisplay.textContent = currentSong.duration;
        }
    }

    // Handle song end
    handleSongEnd() {
        if (this.isRepeated) {
            this.play(); // Repeat current song
        } else {
            this.playNext(); // Play next song
        }
    }

    // Update play/pause button
    updatePlayPauseButton() {
        const icon = this.playPauseBtn.querySelector('i');
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }

    // Update current song display in player
    updateCurrentSongDisplay() {
        if (this.songs.length === 0) return;
        
        const currentSong = this.songs[this.currentSongIndex];
        this.currentSongTitle.textContent = currentSong.title;
        this.currentArtist.textContent = currentSong.artist;
        this.currentAlbumArt.src = currentSong.albumArt;
        
        // Update total time display
        this.totalTimeDisplay.textContent = currentSong.duration;
        
        // Reset current time when song changes
        this.currentTimeDisplay.textContent = '0:00';
        this.progressFill.style.width = '0%';
        this.progressSlider.value = 0;
        
        // Update like button
        this.likeBtn.classList.toggle('liked', currentSong.liked);
        this.likeBtn.innerHTML = currentSong.liked 
            ? '<i class="fas fa-heart"></i>' 
            : '<i class="far fa-heart"></i>';
    }

    // Update player display
    updatePlayerDisplay() {
        this.updateCurrentSongDisplay();
        this.updatePlayPauseButton();
    }

    // Render songs list
    renderSongsList() {
        this.songsList.innerHTML = '';
        
        this.filteredSongs.forEach((song, index) => {
            const songElement = this.createSongElement(song, index);
            this.songsList.appendChild(songElement);
        });
    }

    // Create song element
    createSongElement(song, index) {
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        songItem.dataset.songId = song.id;
        
        if (index === this.currentSongIndex && this.isPlaying) {
            songItem.classList.add('playing');
        }
        
        songItem.innerHTML = `
            <div class="song-number">${index + 1}</div>
            <img src="${song.albumArt}" alt="${song.title}" class="song-image">
            <div class="song-info">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
            <div class="song-duration">${song.duration}</div>
            <button class="song-play-btn" data-song-index="${index}">
                <i class="fas fa-play"></i>
            </button>
        `;
        
        // Add click event to play song
        songItem.addEventListener('click', (e) => {
            if (!e.target.closest('.song-play-btn')) {
                this.playSongByIndex(index);
            }
        });
        
        // Add click event to play button
        const playBtn = songItem.querySelector('.song-play-btn');
        playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.playSongByIndex(index);
        });
        
        return songItem;
    }

    // Play song by index
    playSongByIndex(index) {
        // Get the song from filtered results
        const selectedSong = this.filteredSongs[index];
        
        // Find the index of this song in the original songs array
        const actualIndex = this.songs.findIndex(song => song.id === selectedSong.id);
        
        if (actualIndex !== -1) {
            this.currentSongIndex = actualIndex;
            this.play();
        }
    }

    // Highlight current song in list
    highlightCurrentSong() {
        // Remove previous highlighting
        document.querySelectorAll('.song-item').forEach(item => {
            item.classList.remove('playing');
        });
        
        // Find the current song in the filtered list
        const currentSong = this.songs[this.currentSongIndex];
        const filteredIndex = this.filteredSongs.findIndex(song => song.id === currentSong.id);
        
        if (filteredIndex !== -1) {
            // Add highlighting to current song in filtered list
            const currentSongElement = document.querySelector(`[data-song-index="${filteredIndex}"]`);
            if (currentSongElement) {
                currentSongElement.classList.add('playing');
            }
        }
    }

    // Handle search (simplified - just show all songs)
    handleSearch(query) {
        // For now, just show all songs regardless of search
        this.filteredSongs = [...this.songs];
        this.renderSongsList();
        this.highlightCurrentSong();
    }

    // Handle navigation
    handleNavigation(hash) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to clicked item
        const activeItem = document.querySelector(`[href="${hash}"]`).closest('.nav-item');
        activeItem.classList.add('active');
        
        // Handle different navigation states
        switch (hash) {
            case '#home':
                this.showHomeContent();
                break;
            case '#search':
                this.showSearchContent();
                break;
            case '#library':
                this.showLibraryContent();
                break;
        }
    }

    // Show home content
    showHomeContent() {
        // Content is already visible by default
    }

    // Show search content
    showSearchContent() {
        this.searchInput.focus();
    }

    // Show library content
    showLibraryContent() {
        // Could implement library-specific functionality here
        console.log('Library view activated');
    }

    // Handle keyboard shortcuts
    handleKeyboardShortcuts(e) {
        switch (e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlayPause();
                break;
            case 'ArrowLeft':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.playPrevious();
                }
                break;
            case 'ArrowRight':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.playNext();
                }
                break;
            case 'KeyM':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.toggleMute();
                }
                break;
        }
    }

    // Toggle mute
    toggleMute() {
        if (this.volume > 0) {
            this.lastVolume = this.volume;
            this.setVolume(0);
        } else {
            this.setVolume(this.lastVolume || 0.7);
        }
    }

    // Shuffle playlist
    shufflePlaylist() {
        const shuffled = [...this.songs];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        this.songs = shuffled;
        this.filteredSongs = [...this.songs];
        this.renderSongsList();
    }

    // Restore playlist order
    restorePlaylistOrder() {
        // Reset to original order
        this.loadSampleSongs();
        this.renderSongsList();
    }

    // Format time in MM:SS format
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // Start progress simulation for demo mode
    startProgressSimulation() {
        this.stopProgressSimulation(); // Clear any existing simulation
        
        const currentSong = this.filteredSongs[this.currentSongIndex];
        const durationInSeconds = this.parseDuration(currentSong.duration);
        
        this.progressInterval = setInterval(() => {
            if (!this.isPlaying) return;
            
            // Simulate progress
            const currentTime = parseFloat(this.currentTimeDisplay.textContent.split(':')[0]) * 60 + 
                              parseFloat(this.currentTimeDisplay.textContent.split(':')[1]);
            
            if (currentTime >= durationInSeconds) {
                this.handleSongEnd();
            } else {
                const newTime = currentTime + 1;
                this.currentTimeDisplay.textContent = this.formatTime(newTime);
                
                // Update progress bar
                const progress = (newTime / durationInSeconds) * 100;
                this.progressFill.style.width = `${progress}%`;
                this.progressSlider.value = progress;
            }
        }, 1000);
    }
    
    // Stop progress simulation
    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
    }
    
    // Parse duration string to seconds
    parseDuration(duration) {
        const parts = duration.split(':');
        return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    
    // Show demo message
    showDemoMessage() {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1db954;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            z-index: 1000;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = '🎵 Demo mode: Simulating playback!';
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

    // Initialize the app when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        new SpotifyClone();
    });

// Add some interactive features for the featured playlist
document.addEventListener('DOMContentLoaded', () => {
    const featuredPlaylist = document.querySelector('.playlist-card.featured');
    if (featuredPlaylist) {
        featuredPlaylist.addEventListener('click', () => {
            // Simulate playing the featured playlist
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #1db954;
                color: white;
                padding: 16px 24px;
                border-radius: 8px;
                z-index: 1000;
                font-weight: 500;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                animation: slideIn 0.3s ease;
            `;
            notification.textContent = '🎵 Featured playlist selected!';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        });
    }
});
