document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const songsList = document.getElementById('songs-list');
    const addSongBtn = document.getElementById('add-song-btn');
    const addSongModal = document.getElementById('add-song-modal');
    const addSongForm = document.getElementById('add-song-form');
    const closeModalBtn = document.querySelector('.close');
    const songSearch = document.getElementById('song-search');
    const songSearchBtn = document.getElementById('song-search-btn');
    
    // Load songs on page load
    loadSongs();
    
    // Event listeners
    addSongBtn.addEventListener('click', () => {
        addSongModal.style.display = 'block';
    });
    
    closeModalBtn.addEventListener('click', () => {
        addSongModal.style.display = 'none';
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === addSongModal) {
            addSongModal.style.display = 'none';
        }
    });
    
    addSongForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addSong();
    });
    
    songSearchBtn.addEventListener('click', () => {
        const query = songSearch.value.trim();
        if (query) {
            searchSongs(query);
        } else {
            loadSongs();
        }
    });
    
    songSearch.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const query = songSearch.value.trim();
            if (query) {
                searchSongs(query);
            } else {
                loadSongs();
            }
        }
    });
    
    // Functions
    function loadSongs() {
        // Show loading state
        songsList.innerHTML = '<div class="loading">Loading songs...</div>';
        
        fetch('/songs')
            .then(response => response.json())
            .then(data => {
                displaySongs(data);
            })
            .catch(error => {
                console.error('Error loading songs:', error);
                songsList.innerHTML = '<p>Error loading songs. Please try again later.</p>';
            });
    }
    
    function searchSongs(query) {
        // Show loading state
        songsList.innerHTML = '<div class="loading">Searching songs...</div>';
        
        fetch(`/search/songs/${encodeURIComponent(query)}`)
            .then(response => response.json())
            .then(data => {
                displaySongs(data);
            })
            .catch(error => {
                console.error('Error searching songs:', error);
                songsList.innerHTML = '<p>Error searching songs. Please try again later.</p>';
            });
    }
    
    function displaySongs(songs) {
        if (songs.length === 0) {
            songsList.innerHTML = '<div class="empty-state"><h3>No songs found</h3><p>Add your first song to get started!</p></div>';
            return;
        }
        
        songsList.innerHTML = songs.map(song => `
            <div class="content-item" data-id="${song.id}">
                <div class="actions">
                    <button class="delete-btn" data-id="${song.id}">×</button>
                </div>
                <h3>${song.title}</h3>
                <div class="meta">
                    ${song.composer ? `<span>Composer: ${song.composer}</span>` : ''}
                    ${song.singer ? `<span>Singer: ${song.singer}</span>` : ''}
                </div>
                <div class="content-preview">${song.lyrics}</div>
                ${song.audio_file_path ? `<div class="audio-player"><audio controls src="/uploads/${song.audio_file_path.split('/').pop()}"></audio></div>` : ''}
            </div>
        `).join('');
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                deleteSong(id);
            });
        });
    }
    
    function addSong() {
        const title = document.getElementById('song-title').value.trim();
        const lyrics = document.getElementById('song-lyrics').value.trim();
        const composer = document.getElementById('song-composer').value.trim();
        const singer = document.getElementById('song-singer').value.trim();
        const audioFile = document.getElementById('song-audio').files[0];
        
        if (!title || !lyrics) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Show loading state
        const submitBtn = addSongForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Saving...';
        submitBtn.disabled = true;
        
        const formData = new FormData();
        formData.append('title', title);
        formData.append('lyrics', lyrics);
        if (composer) formData.append('composer', composer);
        if (singer) formData.append('singer', singer);
        if (audioFile) formData.append('audio', audioFile);
        
        fetch('/songs', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) {
                addSongModal.style.display = 'none';
                addSongForm.reset();
                loadSongs();
            } else {
                throw new Error('Failed to add song');
            }
        })
        .catch(error => {
            console.error('Error adding song:', error);
            alert('Error adding song. Please try again.');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }
    
    function deleteSong(id) {
        if (confirm('Are you sure you want to delete this song?')) {
            // Show loading state
            const item = document.querySelector(`.content-item[data-id="${id}"]`);
            const originalContent = item.innerHTML;
            item.innerHTML = '<div class="loading">Deleting...</div>';
            
            fetch(`/songs/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    loadSongs();
                } else {
                    throw new Error('Failed to delete song');
                }
            })
            .catch(error => {
                console.error('Error deleting song:', error);
                alert('Error deleting song. Please try again.');
                item.innerHTML = originalContent;
            });
        }
    }
});