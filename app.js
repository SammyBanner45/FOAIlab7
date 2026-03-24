import { fetchDog, fetchJoke, fetchUser, fetchPost } from './api.js';

// --- Tab Switching Logic ---
const tabBtns = document.querySelectorAll('.tab-btn');
const apiCards = document.querySelectorAll('.api-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        apiCards.forEach(card => card.classList.remove('active-card'));
        
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active-card');
    });
});

// Generic UI State Handlers
function showLoader(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="loader"></div>`;
}

function showError(containerId, message) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="error-state">
            <i class="ph ph-warning-circle"></i>
            <p>${message}</p>
        </div>
    `;
}

// --- Dog Finder Actions ---
let currentDogUrl = '';
const btnGetDog = document.getElementById('btn-get-dog');
const btnCopyDog = document.getElementById('btn-copy-dog');

btnGetDog.addEventListener('click', async () => {
    showLoader('dog-state-container');
    btnCopyDog.classList.add('hidden');
    
    try {
        const { imageUrl, breed } = await fetchDog();
        currentDogUrl = imageUrl;
        
        document.getElementById('dog-state-container').innerHTML = `
            <div class="dog-result fade-in">
                <div class="dog-img-container">
                    <img src="${imageUrl}" alt="${breed}">
                </div>
                <div class="breed-badge">${breed}</div>
            </div>
        `;
        btnCopyDog.classList.remove('hidden');
    } catch (error) {
        showError('dog-state-container', 'Failed to fetch dog. Please retry.');
    }
});

btnCopyDog.addEventListener('click', async () => {
    if (!currentDogUrl) return;
    try {
        await navigator.clipboard.writeText(currentDogUrl);
        const originalText = btnCopyDog.innerHTML;
        btnCopyDog.innerHTML = `<i class="ph ph-check"></i> Copied!`;
        setTimeout(() => {
            btnCopyDog.innerHTML = originalText;
        }, 2000);
    } catch (error) {
        alert('Failed to copy. Clipboard permission denied.');
    }
});


// --- Joke Generator Actions ---
const btnGetJoke = document.getElementById('btn-get-joke');

btnGetJoke.addEventListener('click', async () => {
    showLoader('joke-state-container');
    // Button doubles as "next joke"
    btnGetJoke.innerHTML = `<i class="ph ph-sparkle"></i> Next Joke`;
    
    try {
        const { setup, punchline } = await fetchJoke();
        document.getElementById('joke-state-container').innerHTML = `
            <div class="joke-result fade-in">
                <div class="joke-setup">${setup}</div>
                <div class="joke-punchline">${punchline}</div>
            </div>
        `;
    } catch (error) {
        showError('joke-state-container', 'Failed to fetch joke. Please retry.');
    }
});


// --- Random User Actions ---
const btnGetUser = document.getElementById('btn-get-user');

btnGetUser.addEventListener('click', async () => {
    showLoader('user-state-container');
    
    try {
        const user = await fetchUser();
        document.getElementById('user-state-container').innerHTML = `
            <div class="user-result fade-in">
                <div class="user-avatar">
                    <img src="${user.photo}" alt="${user.name}">
                </div>
                <div class="user-info">
                    <div class="user-name">${user.name}</div>
                    <div class="user-details">
                        <span><i class="ph ph-envelope"></i> ${user.email}</span>
                        <span><i class="ph ph-map-pin"></i> ${user.country}</span>
                        <span><i class="ph ph-cake"></i> ${user.age} yrs • <i class="ph ph-phone"></i> ${user.phone}</span>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        showError('user-state-container', 'Failed to fetch user. Please retry.');
    }
});


// --- JSONPlaceholder Actions ---
const btnGetPost = document.getElementById('btn-get-post');

btnGetPost.addEventListener('click', async () => {
    showLoader('post-state-container');
    
    try {
        const post = await fetchPost();
        document.getElementById('post-state-container').innerHTML = `
            <div class="post-result fade-in">
                <div class="post-title">${post.title}</div>
                <div class="post-body">${post.body}</div>
            </div>
        `;
    } catch (error) {
        showError('post-state-container', 'Failed to fetch post. Please retry.');
    }
});
