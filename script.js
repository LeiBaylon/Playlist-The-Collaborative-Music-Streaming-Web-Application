// ============================================
// SPOTIFY CLONE - MAIN APPLICATION
// ============================================

// Global State
let appState = {
    currentPage: 'home',
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0,
    currentVolume: 1,
    currentProgress: 0.3,
    history: ['home'],
    historyIndex: 0
};

// Playlist Data
const playlistsData = {
    '1': { name: 'My Playlist #1', desc: 'Your favorite songs', image: 10, songs: 25 },
    '2': { name: 'Chill Vibes', desc: 'Relax and unwind', image: 11, songs: 42 },
    '3': { name: 'Workout Mix', desc: 'Get energized', image: 12, songs: 31 },
    '4': { name: 'Indie Rock', desc: 'Indie classics', image: 13, songs: 28 },
    '5': { name: 'Late Night Jazz', desc: 'Smooth jazz', image: 14, songs: 35 },
    '6': { name: 'Summer Hits', desc: 'Summer 2024 songs', image: 15, songs: 50 },
    '7': { name: 'Focus Flow', desc: 'Concentration music', image: 16, songs: 40 },
    '8': { name: 'Party Mix', desc: 'Dance all night', image: 17, songs: 60 }
};

const songsList = [
    { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', album: 'AM', duration: '3:48' },
    { title: 'Reptilia', artist: 'The Strokes', album: 'Room on Fire', duration: '3:38' },
    { title: 'Electric Feel', artist: 'MGMT', album: 'Oracular Spectacular', duration: '3:50' },
    { title: 'Take Me Out', artist: 'Franz Ferdinand', album: 'Franz Ferdinand', duration: '4:18' },
    { title: 'Mr. Brightside', artist: 'The Killers', album: 'Hot Fuss', duration: '3:43' },
    { title: 'The Less I Know The Better', artist: 'Tame Impala', album: 'Currents', duration: '3:46' },
    { title: 'Somebody Told Me', artist: 'The Killers', album: 'Hot Fuss', duration: '3:52' },
    { title: 'Last Nite', artist: 'The Strokes', album: 'Is This It', duration: '3:17' },
    { title: 'Fluorescent Adolescent', artist: 'Arctic Monkeys', album: 'Whatever People Say I Am', duration: '3:31' },
    { title: 'Kids', artist: 'MGMT', album: 'Oracular Spectacular', duration: '4:09' },
    { title: 'Brianstorm', artist: 'Arctic Monkeys', album: 'Favourite Worst Nightmare', duration: '2:47' },
    { title: 'One Way to a Gold Mine', artist: 'Phoenix', album: 'Bankrupt!', duration: '4:22' }
];

const artistsData = {
    '1': { name: 'Arctic Monkeys', followers: '1.2M', image: 30, bio: 'British rock band from Sheffield' },
    '2': { name: 'The Strokes', followers: '850K', image: 31, bio: 'American rock band from New York' },
    '3': { name: 'Tame Impala', followers: '950K', image: 32, bio: 'Psychedelic music project by Kevin Parker' },
    '4': { name: 'The Killers', followers: '1.1M', image: 33, bio: 'American rock band from Las Vegas' },
    '5': { name: 'Franz Ferdinand', followers: '650K', image: 34, bio: 'Scottish post-punk revival band' },
    '6': { name: 'MGMT', followers: '780K', image: 35, bio: 'American psychedelic pop band' },
    '7': { name: 'Phoenix', followers: '520K', image: 36, bio: 'French new wave revival band' },
    '8': { name: 'Two Door Cinema Club', followers: '420K', image: 37, bio: 'Irish indie rock band' }
};

// ============================================
// PAGE ROUTING SYSTEM
// ============================================

function navigateTo(page, data = {}) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = page;
        
        // Add to history if different from current
        if (appState.history[appState.historyIndex] !== page) {
            appState.history.splice(appState.historyIndex + 1);
            appState.history.push(page);
            appState.historyIndex++;
        }
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
        
        // Handle page-specific setup
        if (page === 'playlist' && data.id) {
            setupPlaylistPage(data.id);
        } else if (page === 'artist' && data.id) {
            setupArtistPage(data.id);
        }
        
        // Scroll to top
        document.querySelector('.content-area').scrollTop = 0;
    }
}

function setupPlaylistPage(playlistId) {
    const playlist = playlistsData[playlistId];
    if (!playlist) return;
    
    document.getElementById('playlist-name').textContent = playlist.name;
    document.getElementById('playlist-desc').textContent = playlist.desc;
    document.getElementById('playlist-img').src = `https://picsum.photos/200/200?random=${playlist.image}`;
    document.getElementById('playlist-songs').textContent = `${playlist.songs} songs`;
    document.getElementById('playlist-duration').textContent = '~4 hours';
    
    // Populate songs list
    const playlistSongsContainer = document.getElementById('playlist-songs-list');
    playlistSongsContainer.innerHTML = '';
    
    const playlistSongCount = Math.min(playlist.songs, 10);
    for (let i = 0; i < playlistSongCount; i++) {
        const song = songsList[i % songsList.length];
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        songItem.innerHTML = `
            <div class="song-number">${i + 1}</div>
            <div class="song-info">
                <h6>${song.title}</h6>
                <p>${song.artist}</p>
            </div>
            <div class="song-album">
                <p>${song.album}</p>
            </div>
            <div class="song-duration">${song.duration}</div>
            <button class="btn-icon"><i class="fa-solid fa-ellipsis-h"></i></button>
        `;
        playlistSongsContainer.appendChild(songItem);
    }
}

function setupArtistPage(artistId) {
    const artist = artistsData[artistId];
    if (!artist) return;
    
    document.getElementById('artist-name').textContent = artist.name;
    document.getElementById('artist-followers').textContent = `${artist.followers} followers`;
    document.getElementById('artist-img').src = `https://picsum.photos/300/300?random=${artist.image}`;
    
    // Populate popular songs
    const artistSongsContainer = document.getElementById('artist-songs-list');
    artistSongsContainer.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        const song = songsList[i % songsList.length];
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        songItem.innerHTML = `
            <div class="song-number">${i + 1}</div>
            <div class="song-info">
                <h6>${song.title}</h6>
                <p>${artist.name}</p>
            </div>
            <div class="song-album">
                <p>${song.album}</p>
            </div>
            <div class="song-duration">${song.duration}</div>
            <button class="btn-icon"><i class="fa-solid fa-ellipsis-h"></i></button>
        `;
        artistSongsContainer.appendChild(songItem);
    }
    
    // Populate albums
    const albumsGrid = document.getElementById('artist-albums');
    albumsGrid.innerHTML = '';
    
    const albumTitles = [
        `${artist.name} Album 1`,
        `${artist.name} Album 2`,
        `${artist.name} Album 3`,
        `${artist.name} Album 4`,
        `${artist.name} Album 5`,
        `${artist.name} Album 6`
    ];
    
    for (let i = 0; i < 6; i++) {
        const albumCard = document.createElement('div');
        albumCard.className = 'card';
        albumCard.innerHTML = `
            <div class="card-image">
                <img src="https://picsum.photos/200/200?random=${40 + artist.image + i}" alt="Album">
                <button class="play-btn"><i class="fa-solid fa-play"></i></button>
            </div>
            <h5>${albumTitles[i]}</h5>
            <p>2024</p>
        `;
        albumsGrid.appendChild(albumCard);
    }
}

// ============================================
// PLAYER FUNCTIONALITY
// ============================================

function togglePlayPause() {
    appState.isPlaying = !appState.isPlaying;
    updatePlayPauseButton();
}

function updatePlayPauseButton() {
    const btn = document.getElementById('playPauseBtn');
    const icon = btn.querySelector('i');
    icon.className = appState.isPlaying ? 'fa-solid fa-circle-pause' : 'fa-solid fa-circle-play';
}

function updateProgress(percent) {
    const fill = document.getElementById('progressFill');
    const handle = document.getElementById('progressHandle');
    
    if (fill) fill.style.width = `${percent * 100}%`;
    if (handle) handle.style.left = `${percent * 100}%`;
    
    const totalSeconds = 4 * 60 + 32;
    const currentSeconds = Math.floor(totalSeconds * percent);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    const timeEl = document.querySelector('.time-current');
    if (timeEl) {
        timeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

function updateVolume(percent) {
    const fill = document.getElementById('volumeFill');
    const handle = document.getElementById('volumeHandle');
    
    if (fill) fill.style.width = `${percent * 100}%`;
    if (handle) handle.style.left = `${percent * 100}%`;
}

function updateVolumeIcon() {
    const btn = document.getElementById('volumeBtn');
    if (!btn) return;
    const icon = btn.querySelector('i');
    
    if (appState.currentVolume === 0) {
        icon.className = 'fa-solid fa-volume-xmark';
    } else if (appState.currentVolume < 0.5) {
        icon.className = 'fa-solid fa-volume-low';
    } else {
        icon.className = 'fa-solid fa-volume-high';
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function addButtonClickAnimation(btn) {
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => { btn.style.transform = ''; }, 150);
}

// ============================================
// EVENT LISTENERS - NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Navigation menu items
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            const id = link.getAttribute('data-id');
            navigateTo(page, id ? { id } : {});
            showToast(`📍 ${link.textContent.trim()}`);
        });
    });

    // Navigation buttons
    document.getElementById('backBtn')?.addEventListener('click', () => {
        if (appState.historyIndex > 0) {
            appState.historyIndex--;
            const page = appState.history[appState.historyIndex];
            navigateTo(page);
            showToast('⬅️ Back');
        }
    });

    document.getElementById('forwardBtn')?.addEventListener('click', () => {
        if (appState.historyIndex < appState.history.length - 1) {
            appState.historyIndex++;
            const page = appState.history[appState.historyIndex];
            navigateTo(page);
            showToast('➡️ Forward');
        }
    });

    // Card clicks for playlist/artist navigation
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.play-btn')) {
                appState.isPlaying = true;
                updatePlayPauseButton();
                showToast('▶️ Playing...');
            } else {
                const type = card.getAttribute('data-type');
                const id = card.getAttribute('data-id');
                if (type === 'playlist') {
                    navigateTo('playlist', { id });
                } else if (type === 'artist') {
                    navigateTo('artist', { id });
                } else if (type === 'album') {
                    navigateTo('playlist', { id });
                }
            }
        });
    });

    // Quick pick cards
    document.querySelectorAll('.quick-pick-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.play-btn-small')) {
                appState.isPlaying = true;
                updatePlayPauseButton();
            } else {
                const page = card.getAttribute('data-page');
                if (page) navigateTo(page);
            }
        });
    });

    // Library items
    document.querySelectorAll('.library-item').forEach(item => {
        item.addEventListener('click', () => {
            navigateTo('playlist', { id: '1' });
        });
    });

    // Play buttons
    document.querySelectorAll('.play-btn, .play-btn-small').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            appState.isPlaying = true;
            updatePlayPauseButton();
            showToast('▶️ Now Playing');
        });
    });

    // ============================================
    // EVENT LISTENERS - PLAYER CONTROLS
    // ============================================

    // Play/Pause
    document.getElementById('playPauseBtn')?.addEventListener('click', () => {
        togglePlayPause();
        addButtonClickAnimation(document.getElementById('playPauseBtn'));
    });

    // Shuffle
    document.getElementById('shuffleBtn')?.addEventListener('click', () => {
        appState.isShuffle = !appState.isShuffle;
        document.getElementById('shuffleBtn').classList.toggle('active');
        showToast(appState.isShuffle ? '🔀 Shuffle On' : 'Shuffle Off');
        addButtonClickAnimation(document.getElementById('shuffleBtn'));
    });

    // Repeat
    document.getElementById('repeatBtn')?.addEventListener('click', () => {
        appState.repeatMode = (appState.repeatMode + 1) % 3;
        const btn = document.getElementById('repeatBtn');
        const icon = btn.querySelector('i');
        
        btn.classList.remove('active');
        if (appState.repeatMode === 1) {
            btn.classList.add('active');
            icon.className = 'fa-solid fa-repeat';
            showToast('🔁 Repeat All');
        } else if (appState.repeatMode === 2) {
            btn.classList.add('active');
            icon.className = 'fa-solid fa-repeat-1';
            showToast('🔂 Repeat One');
        } else {
            showToast('Repeat Off');
        }
        addButtonClickAnimation(btn);
    });

    // Previous/Next
    document.getElementById('prevBtn')?.addEventListener('click', () => {
        appState.currentProgress = 0;
        updateProgress(appState.currentProgress);
        showToast('⏮️ Previous Track');
        addButtonClickAnimation(document.getElementById('prevBtn'));
    });

    document.getElementById('nextBtn')?.addEventListener('click', () => {
        appState.currentProgress = 0;
        updateProgress(appState.currentProgress);
        showToast('⏭️ Next Track');
        addButtonClickAnimation(document.getElementById('nextBtn'));
    });

    // ============================================
    // EVENT LISTENERS - PROGRESS BAR
    // ============================================

    const progressBar = document.querySelector('.progress-bar');
    const progressHandle = document.getElementById('progressHandle');
    let isDraggingProgress = false;

    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            appState.currentProgress = Math.max(0, Math.min(1, percent));
            updateProgress(appState.currentProgress);
        });
    }

    if (progressHandle) {
        progressHandle.addEventListener('mousedown', () => {
            isDraggingProgress = true;
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDraggingProgress && progressBar) {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            appState.currentProgress = Math.max(0, Math.min(1, percent));
            updateProgress(appState.currentProgress);
        }
    });

    document.addEventListener('mouseup', () => {
        isDraggingProgress = false;
    });

    // ============================================
    // EVENT LISTENERS - VOLUME
    // ============================================

    const volumeBtn = document.getElementById('volumeBtn');
    const volumeBar = document.querySelector('.volume-bar');
    const volumeHandle = document.getElementById('volumeHandle');
    let isDraggingVolume = false;
    let previousVolume = 1;

    if (volumeBtn) {
        volumeBtn.addEventListener('click', () => {
            if (appState.currentVolume > 0) {
                previousVolume = appState.currentVolume;
                appState.currentVolume = 0;
            } else {
                appState.currentVolume = previousVolume;
            }
            updateVolume(appState.currentVolume);
            updateVolumeIcon();
            showToast(`🔊 ${Math.round(appState.currentVolume * 100)}%`);
            addButtonClickAnimation(volumeBtn);
        });
    }

    if (volumeBar) {
        volumeBar.addEventListener('click', (e) => {
            const rect = volumeBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            appState.currentVolume = Math.max(0, Math.min(1, percent));
            updateVolume(appState.currentVolume);
            updateVolumeIcon();
        });
    }

    if (volumeHandle) {
        volumeHandle.addEventListener('mousedown', () => {
            isDraggingVolume = true;
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDraggingVolume && volumeBar) {
            const rect = volumeBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            appState.currentVolume = Math.max(0, Math.min(1, percent));
            updateVolume(appState.currentVolume);
            updateVolumeIcon();
        }
    });

    document.addEventListener('mouseup', () => {
        isDraggingVolume = false;
    });

    // ============================================
    // EVENT LISTENERS - LIKE BUTTON
    // ============================================

    document.querySelector('.like-btn')?.addEventListener('click', () => {
        const btn = document.querySelector('.like-btn');
        const icon = btn.querySelector('i');
        btn.classList.toggle('liked');
        
        if (btn.classList.contains('liked')) {
            icon.className = 'fa-solid fa-heart';
            showToast('❤️ Added to Liked Songs');
        } else {
            icon.className = 'fa-regular fa-heart';
            showToast('Removed from Liked Songs');
        }
    });

    // ============================================
    // EVENT LISTENERS - SIDEBAR BUTTONS
    // ============================================

    document.querySelector('.create-playlist-btn')?.addEventListener('click', () => {
        showToast('➕ Create New Playlist');
        addButtonClickAnimation(document.querySelector('.create-playlist-btn'));
    });

    document.querySelector('.install-app')?.addEventListener('click', () => {
        showToast('📥 Install App');
        addButtonClickAnimation(document.querySelector('.install-app'));
    });

    document.querySelector('.upgrade-btn')?.addEventListener('click', () => {
        showToast('⭐ Upgrade to Premium');
        addButtonClickAnimation(document.querySelector('.upgrade-btn'));
    });

    // ============================================
    // EVENT LISTENERS - SEARCH
    // ============================================

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const resultsDiv = document.getElementById('search-results');
            const categoriesDiv = document.getElementById('search-categories');
            
            if (query.length > 0) {
                resultsDiv.style.display = 'block';
                categoriesDiv.style.display = 'none';
            } else {
                resultsDiv.style.display = 'none';
                categoriesDiv.style.display = 'block';
            }
        });
    }

    // Category clicks
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.querySelector('h5').textContent;
            showToast(`🎵 ${category} playlist`);
        });
    });

    // ============================================
    // EVENT LISTENERS - LIBRARY FILTERS
    // ============================================

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            showToast(`📂 Filtering by ${filter}`);
        });
    });

    // ============================================
    // KEYBOARD SHORTCUTS
    // ============================================

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            togglePlayPause();
        }
        
        if (e.code === 'ArrowRight') {
            appState.currentProgress = Math.min(1, appState.currentProgress + 0.05);
            updateProgress(appState.currentProgress);
        }
        
        if (e.code === 'ArrowLeft') {
            appState.currentProgress = Math.max(0, appState.currentProgress - 0.05);
            updateProgress(appState.currentProgress);
        }
        
        if (e.code === 'ArrowUp') {
            e.preventDefault();
            appState.currentVolume = Math.min(1, appState.currentVolume + 0.1);
            updateVolume(appState.currentVolume);
            updateVolumeIcon();
            showToast(`🔊 ${Math.round(appState.currentVolume * 100)}%`);
        }
        
        if (e.code === 'ArrowDown') {
            e.preventDefault();
            appState.currentVolume = Math.max(0, appState.currentVolume - 0.1);
            updateVolume(appState.currentVolume);
            updateVolumeIcon();
            showToast(`🔉 ${Math.round(appState.currentVolume * 100)}%`);
        }
    });

    // ============================================
    // INITIALIZATION
    // ============================================

    updateVolume(appState.currentVolume);
    updateProgress(appState.currentProgress);
    updateVolumeIcon();

    // Auto-play simulation
    setInterval(() => {
        if (appState.isPlaying) {
            appState.currentProgress += 0.001;
            if (appState.currentProgress >= 1) {
                if (appState.repeatMode === 2) {
                    appState.currentProgress = 0;
                } else if (appState.repeatMode === 1) {
                    appState.currentProgress = 0;
                } else {
                    appState.isPlaying = false;
                    updatePlayPauseButton();
                }
            }
            updateProgress(appState.currentProgress);
        }
    }, 100);

    // Context Menu Functionality
    const contextMenu = document.getElementById('contextMenu');
    let contextMenuData = null;

    // Show context menu on three-dot button click
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-icon');
        
        if (btn && (btn.querySelector('.fa-ellipsis-vertical') || btn.querySelector('.fa-ellipsis-h') || btn.querySelector('.fa-ellipsis'))) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get data from parent elements
            const songItem = btn.closest('.song-item');
            const playlistItem = btn.closest('.playlist-item');
            const libraryItem = btn.closest('.library-item');
            const cardItem = btn.closest('.card');
            
            // Store context data
            contextMenuData = {
                element: songItem || playlistItem || libraryItem || cardItem,
                type: songItem ? 'song' : playlistItem ? 'playlist' : libraryItem ? 'library' : 'card'
            };
            
            // Position the menu
            const x = e.clientX;
            const y = e.clientY;
            
            // Get menu dimensions
            contextMenu.style.display = 'block';
            const menuWidth = contextMenu.offsetWidth;
            const menuHeight = contextMenu.offsetHeight;
            
            // Adjust position if menu goes off screen
            let posX = x;
            let posY = y;
            
            if (x + menuWidth > window.innerWidth) {
                posX = x - menuWidth;
            }
            
            if (y + menuHeight > window.innerHeight) {
                posY = y - menuHeight;
            }
            
            contextMenu.style.left = posX + 'px';
            contextMenu.style.top = posY + 'px';
            contextMenu.classList.add('show');
        } else {
            // Close menu if clicking outside
            if (!e.target.closest('.context-menu')) {
                contextMenu.classList.remove('show');
                setTimeout(() => {
                    if (!contextMenu.classList.contains('show')) {
                        contextMenu.style.display = 'none';
                    }
                }, 200);
            }
        }
    });

    // Handle context menu item clicks
    contextMenu.addEventListener('click', (e) => {
        const menuItem = e.target.closest('.context-menu-item');
        if (!menuItem) return;
        
        const action = menuItem.dataset.action;
        
        switch(action) {
            case 'add-to-queue':
                showToast('Added to queue');
                break;
            case 'add-to-playlist':
                showToast('Added to playlist');
                break;
            case 'go-to-artist':
                if (contextMenuData && contextMenuData.element) {
                    const artistLink = contextMenuData.element.querySelector('[data-page="artist"]');
                    if (artistLink) {
                        artistLink.click();
                    } else {
                        showToast('Artist page not available');
                    }
                }
                break;
            case 'go-to-album':
                if (contextMenuData && contextMenuData.element) {
                    const albumLink = contextMenuData.element.querySelector('[data-page="playlist"]');
                    if (albumLink) {
                        albumLink.click();
                    } else {
                        showToast('Album page not available');
                    }
                }
                break;
            case 'share':
                showToast('Sharing options');
                break;
            case 'copy-link':
                showToast('Link copied to clipboard');
                break;
            case 'remove':
                showToast('Removed from playlist');
                break;
        }
        
        // Close menu after action
        contextMenu.classList.remove('show');
        setTimeout(() => {
            contextMenu.style.display = 'none';
        }, 200);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contextMenu.classList.contains('show')) {
            contextMenu.classList.remove('show');
            setTimeout(() => {
                contextMenu.style.display = 'none';
            }, 200);
        }
    });

    // Full Screen Player Functionality
    const fullscreenPlayer = document.getElementById('fullscreenPlayer');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const fullscreenClose = document.getElementById('fullscreenClose');
    const fullscreenArtwork = document.getElementById('fullscreenArtwork');
    const fullscreenTrackName = document.getElementById('fullscreenTrackName');
    const fullscreenTrackArtist = document.getElementById('fullscreenTrackArtist');
    const fullscreenProgressFill = document.getElementById('fullscreenProgressFill');
    const fullscreenProgressHandle = document.getElementById('fullscreenProgressHandle');
    const fullscreenTimeCurrent = document.getElementById('fullscreenTimeCurrent');
    const fullscreenTimeTotal = document.getElementById('fullscreenTimeTotal');
    const fullscreenPlayPauseBtn = document.getElementById('fullscreenPlayPauseBtn');
    const fullscreenShuffleBtn = document.getElementById('fullscreenShuffleBtn');
    const fullscreenRepeatBtn = document.getElementById('fullscreenRepeatBtn');
    const fullscreenPrevBtn = document.getElementById('fullscreenPrevBtn');
    const fullscreenNextBtn = document.getElementById('fullscreenNextBtn');
    const fullscreenLikeBtn = document.getElementById('fullscreenLikeBtn');
    const fullscreenVolumeBtn = document.getElementById('fullscreenVolumeBtn');
    const fullscreenVolumeFill = document.getElementById('fullscreenVolumeFill');
    const fullscreenVolumeHandle = document.getElementById('fullscreenVolumeHandle');

    // Sync fullscreen player with main player
    function syncFullscreenPlayer() {
        // Sync track info
        const currentTrackImg = document.querySelector('.current-track-img');
        const trackName = document.querySelector('.track-name');
        const trackArtist = document.querySelector('.track-artist');
        
        if (currentTrackImg) fullscreenArtwork.src = currentTrackImg.src;
        if (trackName) fullscreenTrackName.textContent = trackName.textContent;
        if (trackArtist) fullscreenTrackArtist.textContent = trackArtist.textContent;
        
        // Sync progress
        fullscreenProgressFill.style.width = progressFill.style.width;
        fullscreenProgressHandle.style.left = progressFill.style.width;
        fullscreenTimeCurrent.textContent = document.querySelector('.time-current').textContent;
        fullscreenTimeTotal.textContent = document.querySelector('.time-total').textContent;
        
        // Sync volume
        fullscreenVolumeFill.style.width = volumeFill.style.width;
        fullscreenVolumeHandle.style.left = volumeFill.style.width;
        
        // Sync play/pause button
        const mainPlayIcon = playPauseBtn.querySelector('i');
        const fullscreenPlayIcon = fullscreenPlayPauseBtn.querySelector('i');
        fullscreenPlayIcon.className = mainPlayIcon.className;
        
        // Sync shuffle/repeat states
        if (shuffleBtn.classList.contains('active')) {
            fullscreenShuffleBtn.classList.add('active');
        } else {
            fullscreenShuffleBtn.classList.remove('active');
        }
        
        if (repeatBtn.classList.contains('active')) {
            fullscreenRepeatBtn.classList.add('active');
        } else {
            fullscreenRepeatBtn.classList.remove('active');
        }
    }

    // Open fullscreen player
    fullscreenBtn.addEventListener('click', () => {
        syncFullscreenPlayer();
        fullscreenPlayer.classList.add('show');
        document.body.style.overflow = 'hidden';
    });

    // Close fullscreen player
    function closeFullscreen() {
        fullscreenPlayer.classList.remove('show');
        document.body.style.overflow = '';
    }

    fullscreenClose.addEventListener('click', closeFullscreen);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && fullscreenPlayer.classList.contains('show')) {
            closeFullscreen();
        }
    });

    // Sync fullscreen controls with main controls
    fullscreenPlayPauseBtn.addEventListener('click', () => {
        playPauseBtn.click();
        const mainPlayIcon = playPauseBtn.querySelector('i');
        const fullscreenPlayIcon = fullscreenPlayPauseBtn.querySelector('i');
        fullscreenPlayIcon.className = mainPlayIcon.className;
    });

    fullscreenPrevBtn.addEventListener('click', () => {
        prevBtn.click();
    });

    fullscreenNextBtn.addEventListener('click', () => {
        nextBtn.click();
    });

    fullscreenShuffleBtn.addEventListener('click', () => {
        shuffleBtn.click();
        fullscreenShuffleBtn.classList.toggle('active');
    });

    fullscreenRepeatBtn.addEventListener('click', () => {
        repeatBtn.click();
        fullscreenRepeatBtn.classList.toggle('active');
    });

    fullscreenLikeBtn.addEventListener('click', () => {
        const likeBtn = document.querySelector('.like-btn');
        likeBtn.click();
        fullscreenLikeBtn.classList.toggle('liked');
        const icon = fullscreenLikeBtn.querySelector('i');
        if (fullscreenLikeBtn.classList.contains('liked')) {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
        } else {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
        }
    });

    // Fullscreen progress bar
    const fullscreenProgressBar = document.querySelector('.fullscreen-progress-bar');
    fullscreenProgressBar.addEventListener('click', (e) => {
        const rect = fullscreenProgressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const newProgress = Math.max(0, Math.min(100, percent * 100));
        
        appState.currentProgress = newProgress;
        updateProgress(newProgress);
        
        // Update fullscreen progress
        fullscreenProgressFill.style.width = newProgress + '%';
        fullscreenProgressHandle.style.left = newProgress + '%';
    });

    // Fullscreen volume bar
    const fullscreenVolumeBar = document.querySelector('.fullscreen-volume-bar');
    fullscreenVolumeBar.addEventListener('click', (e) => {
        const rect = fullscreenVolumeBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const newVolume = Math.max(0, Math.min(100, percent * 100));
        
        appState.volume = newVolume;
        updateVolume(newVolume);
        
        // Update fullscreen volume
        fullscreenVolumeFill.style.width = newVolume + '%';
        fullscreenVolumeHandle.style.left = newVolume + '%';
    });

    // Fullscreen volume button
    fullscreenVolumeBtn.addEventListener('click', () => {
        volumeBtn.click();
        const mainIcon = volumeBtn.querySelector('i');
        const fullscreenIcon = fullscreenVolumeBtn.querySelector('i');
        fullscreenIcon.className = mainIcon.className;
    });

    // Keep fullscreen player synced during playback
    setInterval(() => {
        if (fullscreenPlayer.classList.contains('show')) {
            // Sync progress
            fullscreenProgressFill.style.width = progressFill.style.width;
            fullscreenProgressHandle.style.left = progressFill.style.width;
            fullscreenTimeCurrent.textContent = document.querySelector('.time-current').textContent;
            
            // Sync play/pause icon
            const mainPlayIcon = playPauseBtn.querySelector('i');
            const fullscreenPlayIcon = fullscreenPlayPauseBtn.querySelector('i');
            if (mainPlayIcon.className !== fullscreenPlayIcon.className) {
                fullscreenPlayIcon.className = mainPlayIcon.className;
            }
        }
    }, 100);

    console.log('🎵 PlayList loaded successfully!');
    console.log('⌨️ Keyboard shortcuts: Space (play/pause), Arrow keys (volume/progress), F (fullscreen)');
});
