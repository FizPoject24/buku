// Check if user is logged in
if (!sessionStorage.getItem('isLoggedIn')) {
    window.location.href = 'index.html';
}

// Application State
let books = [];
let currentTheme = 'light';
let editingBookId = null;

// DOM Elements
const welcomeText = document.getElementById('welcomeText');
const themeToggle = document.getElementById('themeToggle');
const addBookBtn = document.getElementById('addBookBtn');
const logoutBtn = document.getElementById('logoutBtn');
const bookModal = document.getElementById('bookModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const bookForm = document.getElementById('bookForm');
const booksContainer = document.getElementById('booksContainer');
const notificationContainer = document.getElementById('notificationContainer');

// Statistics Elements
const totalBooksEl = document.getElementById('totalBooks');
const readingBooksEl = document.getElementById('readingBooks');
const finishedBooksEl = document.getElementById('finishedBooks');
const favoriteBooksEl = document.getElementById('favoriteBooks');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const username = sessionStorage.getItem('username');
    welcomeText.textContent = `Selamat datang, ${username}!`;

    loadBooksFromStorage();
    loadThemeFromStorage();
    renderBooks();
    updateStatistics();
    initializeCoverUpload();
});

// Cover Upload Handling
let currentCoverBase64 = null;

function initializeCoverUpload() {
    const dropzone = document.getElementById('coverDropzone');
    const input = document.getElementById('bookCoverInput');
    const removeBtn = document.getElementById('removeCover');
    const preview = document.getElementById('coverPreview');
    const previewContainer = document.getElementById('coverPreviewContainer');

    dropzone.addEventListener('click', () => input.click());

    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleCoverFile(file);
    });

    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-active');
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('drag-active');
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-active');
        const file = e.dataTransfer.files[0];
        if (file) handleCoverFile(file);
    });

    removeBtn.addEventListener('click', () => {
        currentCoverBase64 = null;
        previewContainer.style.display = 'none';
        dropzone.style.display = 'flex';
        input.value = '';
    });
}

function handleCoverFile(file) {
    if (!file.type.startsWith('image/')) {
        showNotification('error', 'Format Salah', 'Harap pilih file gambar');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        currentCoverBase64 = e.target.result;
        const preview = document.getElementById('coverPreview');
        const previewContainer = document.getElementById('coverPreviewContainer');
        const dropzone = document.getElementById('coverDropzone');

        preview.src = currentCoverBase64;
        previewContainer.style.display = 'block';
        dropzone.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// Theme Management
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    showNotification('success', 'Tema Diubah', `Mode ${currentTheme === 'dark' ? 'Malam' : 'Siang'} diaktifkan`);
}

function loadThemeFromStorage() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        currentTheme = savedTheme;
        document.documentElement.setAttribute('data-theme', currentTheme);
    }
}

themeToggle.addEventListener('click', toggleTheme);

// Logout
logoutBtn.addEventListener('click', () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('username');
        showNotification('info', 'Logout', 'Berhasil keluar dari aplikasi');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
});

// Local Storage Management
function saveBooksToStorage() {
    localStorage.setItem('books', JSON.stringify(books));
}

function loadBooksFromStorage() {
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
        books = JSON.parse(savedBooks);
    }
}

// Modal Management
function openAddBookModal() {
    editingBookId = null;
    currentCoverBase64 = null;
    document.getElementById('modalTitle').textContent = 'Tambah Buku Baru';
    bookForm.reset();
    document.getElementById('coverPreviewContainer').style.display = 'none';
    document.getElementById('coverDropzone').style.display = 'flex';
    bookModal.classList.add('active');
}

function openEditBookModal(bookId) {
    editingBookId = bookId;
    const book = books.find(b => b.id === bookId);

    if (!book) return;

    document.getElementById('modalTitle').textContent = 'Edit Buku';
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('bookAuthor').value = book.author;
    document.getElementById('bookStatus').value = book.status;
    document.getElementById('bookLink').value = book.link || '';
    document.getElementById('bookDescription').value = book.description || '';
    document.getElementById('bookFavorite').checked = book.favorite;

    // Handle Cover Preview
    const previewContainer = document.getElementById('coverPreviewContainer');
    const dropzone = document.getElementById('coverDropzone');
    if (book.cover) {
        currentCoverBase64 = book.cover;
        document.getElementById('coverPreview').src = book.cover;
        previewContainer.style.display = 'block';
        dropzone.style.display = 'none';
    } else {
        currentCoverBase64 = null;
        previewContainer.style.display = 'none';
        dropzone.style.display = 'flex';
    }

    bookModal.classList.add('active');
}

function closeBookModal() {
    bookModal.classList.remove('active');
    editingBookId = null;
}

addBookBtn.addEventListener('click', openAddBookModal);
closeModal.addEventListener('click', closeBookModal);
cancelBtn.addEventListener('click', closeBookModal);

// Close modal on outside click
bookModal.addEventListener('click', (e) => {
    if (e.target.id === 'bookModal') {
        closeBookModal();
    }
});

// Form Submission
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const bookData = {
        title: document.getElementById('bookTitle').value.trim(),
        author: document.getElementById('bookAuthor').value.trim(),
        status: document.getElementById('bookStatus').value,
        link: document.getElementById('bookLink').value.trim(),
        cover: currentCoverBase64,
        description: document.getElementById('bookDescription').value.trim(),
        favorite: document.getElementById('bookFavorite').checked,
    };

    if (editingBookId) {
        // Update existing book
        const bookIndex = books.findIndex(b => b.id === editingBookId);
        if (bookIndex !== -1) {
            books[bookIndex] = {
                ...books[bookIndex],
                ...bookData,
                updatedAt: new Date().toISOString(),
            };
            showNotification('success', 'Buku Diperbarui', `"${bookData.title}" berhasil diperbarui`);
        }
    } else {
        // Add new book
        const newBook = {
            id: Date.now().toString(),
            ...bookData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        books.unshift(newBook);
        showNotification('success', 'Buku Ditambahkan', `"${bookData.title}" berhasil ditambahkan`);
    }

    saveBooksToStorage();
    renderBooks();
    updateStatistics();
    closeBookModal();
});

// Delete Book
function deleteBook(bookId, event) {
    if (event) event.stopPropagation();
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    if (confirm(`Apakah Anda yakin ingin menghapus "${book.title}"?`)) {
        books = books.filter(b => b.id !== bookId);
        saveBooksToStorage();
        renderBooks();
        updateStatistics();
        showNotification('success', 'Buku Dihapus', `"${book.title}" telah dihapus`);
    }
}

// Toggle Favorite
function toggleFavorite(bookId, event) {
    event.stopPropagation();
    const book = books.find(b => b.id === bookId);
    if (book) {
        book.favorite = !book.favorite;
        saveBooksToStorage();
        renderBooks();
        updateStatistics();
        showNotification('info', 'Favorit', book.favorite ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit');
    }
}

// Render Books
function renderBooks() {
    if (books.length === 0) {
        booksContainer.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
                <h3>Belum Ada Buku</h3>
                <p>Mulai tambahkan buku yang ingin Anda baca</p>
                <button class="btn-primary" onclick="openAddBookModal()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Tambah Buku Pertama
                </button>
            </div>
        `;
        return;
    }

    booksContainer.innerHTML = books.map(book => createBookCard(book)).join('');
}

function createBookCard(book) {
    const statusLabels = {
        reading: 'Sedang Dibaca',
        finished: 'Selesai Dibaca'
    };

    const coverHtml = book.cover
        ? `<img src="${book.cover}" class="book-cover-image" alt="${book.title}">`
        : `<div class="book-cover-image" style="background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; color: var(--text-tertiary);">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
           </div>`;

    return `
        <div class="book-card" onclick="handleBookClick('${book.id}')">
            ${coverHtml}
            <div class="book-content-wrapper">
                <div class="book-header">
                    <div>
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">oleh ${book.author}</p>
                    </div>
                    <button class="book-favorite ${book.favorite ? 'active' : ''}" onclick="toggleFavorite('${book.id}', event)">
                        <svg viewBox="0 0 24 24" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </button>
                </div>

                <span class="book-status ${book.status}">${statusLabels[book.status]}</span>

                ${book.description ? `<p class="book-description">${book.description}</p>` : ''}

                <div class="book-actions">
                    <button class="action-btn edit" onclick="event.stopPropagation(); openEditBookModal('${book.id}')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                        Edit
                    </button>
                    <button class="action-btn delete" onclick="deleteBook('${book.id}', event)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                        Hapus
                    </button>
                </div>
            </div>
        </div>
    `;
}

function handleBookClick(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book && book.link) {
        window.open(book.link, '_blank');
    } else {
        openEditBookModal(bookId);
    }
}

// Update Statistics
function updateStatistics() {
    const total = books.length;
    const reading = books.filter(b => b.status === 'reading').length;
    const finished = books.filter(b => b.status === 'finished').length;
    const favorite = books.filter(b => b.favorite).length;

    animateNumber(totalBooksEl, total);
    animateNumber(readingBooksEl, reading);
    animateNumber(finishedBooksEl, finished);
    animateNumber(favoriteBooksEl, favorite);
}

function animateNumber(element, targetNumber) {
    const currentNumber = parseInt(element.textContent) || 0;

    // If starting from 0 or target is 0, just set it directly
    if (currentNumber === 0 || targetNumber === 0) {
        element.textContent = targetNumber;
        return;
    }

    // If numbers are the same, no need to animate
    if (currentNumber === targetNumber) {
        return;
    }

    const increment = targetNumber > currentNumber ? 1 : -1;
    const duration = 300;
    const steps = Math.abs(targetNumber - currentNumber);
    const stepDuration = steps > 0 ? duration / steps : 0;

    let current = currentNumber;

    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;

        if (current === targetNumber) {
            clearInterval(timer);
        }
    }, stepDuration);
}

// Notifications
function showNotification(type, title, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    notification.innerHTML = `
        <div class="notification-icon">${icons[type]}</div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </button>
    `;

    notificationContainer.appendChild(notification);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Make functions globally accessible
window.openAddBookModal = openAddBookModal;
window.openEditBookModal = openEditBookModal;
window.deleteBook = deleteBook;
window.toggleFavorite = toggleFavorite;
