document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const storiesList = document.getElementById('stories-list');
    const addStoryBtn = document.getElementById('add-story-btn');
    const addStoryModal = document.getElementById('add-story-modal');
    const addStoryForm = document.getElementById('add-story-form');
    const closeModalBtn = document.querySelector('.close');
    const storySearch = document.getElementById('story-search');
    const storySearchBtn = document.getElementById('story-search-btn');
    
    // Load stories on page load
    loadStories();
    
    // Event listeners
    addStoryBtn.addEventListener('click', () => {
        addStoryModal.style.display = 'block';
    });
    
    closeModalBtn.addEventListener('click', () => {
        addStoryModal.style.display = 'none';
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === addStoryModal) {
            addStoryModal.style.display = 'none';
        }
    });
    
    addStoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addStory();
    });
    
    storySearchBtn.addEventListener('click', () => {
        const query = storySearch.value.trim();
        if (query) {
            searchStories(query);
        } else {
            loadStories();
        }
    });
    
    storySearch.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const query = storySearch.value.trim();
            if (query) {
                searchStories(query);
            } else {
                loadStories();
            }
        }
    });
    
    // Functions
    function loadStories() {
        // Show loading state
        storiesList.innerHTML = '<div class="loading">Loading stories...</div>';
        
        fetch('/stories')
            .then(response => response.json())
            .then(data => {
                displayStories(data);
            })
            .catch(error => {
                console.error('Error loading stories:', error);
                storiesList.innerHTML = '<p>Error loading stories. Please try again later.</p>';
            });
    }
    
    function searchStories(query) {
        // Show loading state
        storiesList.innerHTML = '<div class="loading">Searching stories...</div>';
        
        fetch(`/search/stories/${encodeURIComponent(query)}`)
            .then(response => response.json())
            .then(data => {
                displayStories(data);
            })
            .catch(error => {
                console.error('Error searching stories:', error);
                storiesList.innerHTML = '<p>Error searching stories. Please try again later.</p>';
            });
    }
    
    function displayStories(stories) {
        if (stories.length === 0) {
            storiesList.innerHTML = '<div class="empty-state"><h3>No stories found</h3><p>Add your first story to get started!</p></div>';
            return;
        }
        
        storiesList.innerHTML = stories.map(story => `
            <div class="content-item" data-id="${story.id}">
                <div class="actions">
                    <button class="delete-btn" data-id="${story.id}">×</button>
                </div>
                <h3>${story.title}</h3>
                <div class="meta">Date: ${formatDate(story.date)}</div>
                <div class="content-preview">${story.content}</div>
                ${story.tags ? `<div class="tags">${story.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}</div>` : ''}
            </div>
        `).join('');
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                deleteStory(id);
            });
        });
    }
    
    function addStory() {
        const title = document.getElementById('story-title').value.trim();
        const content = document.getElementById('story-content').value.trim();
        const date = document.getElementById('story-date').value;
        const tags = document.getElementById('story-tags').value.trim();
        
        if (!title || !content || !date) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Show loading state
        const submitBtn = addStoryForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Saving...';
        submitBtn.disabled = true;
        
        fetch('/stories', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content, date, tags })
        })
        .then(response => {
            if (response.ok) {
                addStoryModal.style.display = 'none';
                addStoryForm.reset();
                document.getElementById('story-date').value = new Date().toISOString().split('T')[0];
                loadStories();
            } else {
                throw new Error('Failed to add story');
            }
        })
        .catch(error => {
            console.error('Error adding story:', error);
            alert('Error adding story. Please try again.');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }
    
    function deleteStory(id) {
        if (confirm('Are you sure you want to delete this story?')) {
            // Show loading state
            const item = document.querySelector(`.content-item[data-id="${id}"]`);
            const originalContent = item.innerHTML;
            item.innerHTML = '<div class="loading">Deleting...</div>';
            
            fetch(`/stories/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    loadStories();
                } else {
                    throw new Error('Failed to delete story');
                }
            })
            .catch(error => {
                console.error('Error deleting story:', error);
                alert('Error deleting story. Please try again.');
                item.innerHTML = originalContent;
            });
        }
    }
    
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
});