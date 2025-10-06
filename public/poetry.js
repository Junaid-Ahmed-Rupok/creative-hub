document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const poetryList = document.getElementById('poetry-list');
    const poetryDetail = document.getElementById('poetry-detail');
    const addPoetryBtn = document.getElementById('add-poetry-btn');
    const addPoetryModal = document.getElementById('add-poetry-modal');
    const addPoetryForm = document.getElementById('add-poetry-form');
    const closeModalBtn = document.querySelector('.close');
    const cancelBtn = document.getElementById('cancel-poetry-btn');
    const poetrySearch = document.getElementById('poetry-search');
    
    // Detail view elements
    const detailTitle = document.getElementById('detail-title');
    const detailDate = document.getElementById('detail-date');
    const detailContent = document.getElementById('detail-content');
    const detailTags = document.getElementById('detail-tags');
    const backToListBtn = document.getElementById('back-to-list-btn');
    const editPoemBtn = document.getElementById('edit-poem-btn');
    const deletePoemBtn = document.getElementById('delete-poem-btn');
    
    // Modal elements
    const modalTitle = document.getElementById('modal-title');
    const submitBtn = document.getElementById('submit-btn');
    
    // Stats elements
    const poetryCountEl = document.getElementById('poetry-count');
    const tagsCountEl = document.getElementById('tags-count');
    const wordsCountEl = document.getElementById('words-count');
    
    // Current poem being viewed/edited
    let currentPoem = null;
    let isEditMode = false;
    
    // Load poetry on page load
    loadPoetry();
    
    // Event listeners
    addPoetryBtn.addEventListener('click', () => {
        openModal();
    });
    
    closeModalBtn.addEventListener('click', () => {
        closeModal();
    });
    
    cancelBtn.addEventListener('click', () => {
        closeModal();
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === addPoetryModal) {
            closeModal();
        }
    });
    
    addPoetryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isEditMode) {
            updatePoem();
        } else {
            addPoetry();
        }
    });
    
    poetrySearch.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query) {
            searchPoetry(query);
        } else {
            loadPoetry();
        }
    });
    
    backToListBtn.addEventListener('click', () => {
        showPoetryList();
    });
    
    editPoemBtn.addEventListener('click', () => {
        openEditModal();
    });
    
    deletePoemBtn.addEventListener('click', () => {
        deletePoem(currentPoem.id);
    });
    
    // Functions
    function loadPoetry() {
        poetryList.innerHTML = '<div class="loading">Loading your poetry collection...</div>';
        showPoetryList();
        
        fetch('/poetry')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to load poetry');
                }
                return response.json();
            })
            .then(data => {
                displayPoetryList(data);
                updateStats(data);
            })
            .catch(error => {
                console.error('Error loading poetry:', error);
                poetryList.innerHTML = '<p>Error loading poetry. Please try again later.</p>';
            });
    }
    
    function searchPoetry(query) {
        poetryList.innerHTML = '<div class="loading">Searching through your verses...</div>';
        showPoetryList();
        
        fetch(`/search/poetry/${encodeURIComponent(query)}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to search poetry');
                }
                return response.json();
            })
            .then(data => {
                displayPoetryList(data);
                updateStats(data);
            })
            .catch(error => {
                console.error('Error searching poetry:', error);
                poetryList.innerHTML = '<p>Error searching poetry. Please try again later.</p>';
            });
    }
    
    function displayPoetryList(poems) {
        if (poems.length === 0) {
            poetryList.innerHTML = `
                <div class="empty-state">
                    <h3>No poetry found</h3>
                    <p>Start your poetic journey by adding your first poem!</p>
                </div>
            `;
            return;
        }
        
        // Sort poems by date (newest first)
        poems.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        const html = poems.map(poem => `
            <div class="poetry-item" data-id="${poem.id}">
                <div class="poetry-item-header">
                    <h3 class="poetry-item-title">${poem.title}</h3>
                    <span class="poetry-item-date">${formatDate(poem.date)}</span>
                </div>
                <div class="poetry-item-preview">${poem.content}</div>
                ${poem.tags ? `<div class="poetry-item-tags">${poem.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}</div>` : ''}
            </div>
        `).join('');
        
        poetryList.innerHTML = html;
        
        // Add click event listeners to poetry items
        document.querySelectorAll('.poetry-item').forEach(item => {
            item.addEventListener('click', function() {
                const poemId = this.getAttribute('data-id');
                showPoemDetail(poemId);
            });
        });
    }
    
    function showPoemDetail(poemId) {
        // Fetch the full poem data
        fetch(`/poetry/${poemId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to load poem details');
                }
                return response.json();
            })
            .then(poem => {
                currentPoem = poem;
                
                detailTitle.textContent = poem.title;
                detailDate.textContent = formatDate(poem.date);
                detailContent.textContent = poem.content;
                
                if (poem.tags) {
                    detailTags.innerHTML = poem.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('');
                } else {
                    detailTags.innerHTML = '';
                }
                
                poetryDetail.classList.add('active');
                poetryList.style.display = 'none';
            })
            .catch(error => {
                console.error('Error loading poem details:', error);
                alert('Error loading poem details. Please try again.');
            });
    }
    
    function showPoetryList() {
        poetryDetail.classList.remove('active');
        poetryList.style.display = 'grid';
        currentPoem = null;
    }
    
    function openModal() {
        isEditMode = false;
        modalTitle.textContent = 'Add New Poem';
        submitBtn.textContent = 'Save Poem';
        addPoetryForm.reset();
        document.getElementById('poem-date').value = new Date().toISOString().split('T')[0];
        addPoetryModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    function openEditModal() {
        if (!currentPoem) return;
        
        isEditMode = true;
        modalTitle.textContent = 'Edit Poem';
        submitBtn.textContent = 'Update Poem';
        
        document.getElementById('poem-title').value = currentPoem.title;
        document.getElementById('poem-content').value = currentPoem.content;
        document.getElementById('poem-date').value = currentPoem.date;
        document.getElementById('poem-tags').value = currentPoem.tags || '';
        
        addPoetryModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        addPoetryModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        addPoetryForm.reset();
        isEditMode = false;
    }
    
    function addPoetry() {
        const title = document.getElementById('poem-title').value.trim();
        const content = document.getElementById('poem-content').value.trim();
        const date = document.getElementById('poem-date').value;
        const tags = document.getElementById('poem-tags').value.trim();
        
        if (!title || !content || !date) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Show loading state
        submitBtn.textContent = 'Creating...';
        submitBtn.disabled = true;
        
        fetch('/poetry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content, date, tags })
        })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => {
                    throw new Error(text || 'Failed to add poem');
                });
            }
            return response.json();
        })
        .then(data => {
            closeModal();
            loadPoetry();
        })
        .catch(error => {
            console.error('Error adding poem:', error);
            alert('Error adding poem: ' + error.message);
        })
        .finally(() => {
            submitBtn.textContent = 'Save Poem';
            submitBtn.disabled = false;
        });
    }
    
    function updatePoem() {
        if (!currentPoem) return;
        
        const title = document.getElementById('poem-title').value.trim();
        const content = document.getElementById('poem-content').value.trim();
        const date = document.getElementById('poem-date').value;
        const tags = document.getElementById('poem-tags').value.trim();
        
        if (!title || !content || !date) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Show loading state
        submitBtn.textContent = 'Updating...';
        submitBtn.disabled = true;
        
        fetch(`/poetry/${currentPoem.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content, date, tags })
        })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => {
                    throw new Error(text || 'Failed to update poem');
                });
            }
            closeModal();
            loadPoetry();
        })
        .catch(error => {
            console.error('Error updating poem:', error);
            alert('Error updating poem: ' + error.message);
        })
        .finally(() => {
            submitBtn.textContent = 'Update Poem';
            submitBtn.disabled = false;
        });
    }
    
    function deletePoem(id) {
        if (confirm('Are you sure you want to delete this poem? This action cannot be undone.')) {
            fetch(`/poetry/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (!response.ok) {
                    return response.text().then(text => {
                        throw new Error(text || 'Failed to delete poem');
                    });
                }
                showPoetryList();
                loadPoetry();
            })
            .catch(error => {
                console.error('Error deleting poem:', error);
                alert('Error deleting poem: ' + error.message);
            });
        }
    }
    
    function updateStats(poems) {
        // Update poetry count
        poetryCountEl.textContent = poems.length;
        
        // Calculate unique tags
        const allTags = poems.flatMap(poem => 
            poem.tags ? poem.tags.split(',').map(tag => tag.trim()) : []
        );
        const uniqueTags = [...new Set(allTags)];
        tagsCountEl.textContent = uniqueTags.length;
        
        // Calculate total words
        const totalWords = poems.reduce((total, poem) => {
            return total + poem.content.split(/\s+/).length;
        }, 0);
        wordsCountEl.textContent = totalWords;
    }
    
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
});