/**
 * Centralized API Fetching Module
 * Keeps network logic decoupled from UI logic.
 */

// 1. Dog API
export async function fetchDog() {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        const data = await response.json();
        
        // Extract breed from URL: /breeds/hound-afghan/n02085465_100.jpg
        const urlParts = data.message.split('/');
        // The breed is usually the part after 'breeds', so index 4
        let breed = 'Unknown Breed';
        if (urlParts.includes('breeds')) {
            const breedIndex = urlParts.indexOf('breeds') + 1;
            breed = urlParts[breedIndex].replace('-', ' ');
        }
        
        return { imageUrl: data.message, breed };
    } catch (error) {
        console.error('Error in fetchDog:', error);
        throw error;
    }
}

// 2. Joke API
export async function fetchJoke() {
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) throw new Error('Failed to fetch joke');
        const data = await response.json();
        return { setup: data.setup, punchline: data.punchline };
    } catch (error) {
        console.error('Error in fetchJoke:', error);
        throw error;
    }
}

// 3. Random User API
export async function fetchUser() {
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user');
        const data = await response.json();
        
        const user = data.results[0];
        return {
            name: `${user.name.first} ${user.name.last}`,
            photo: user.picture.large,
            email: user.email,
            country: user.location.country,
            age: user.dob.age,
            phone: user.phone
        };
    } catch (error) {
        console.error('Error in fetchUser:', error);
        throw error;
    }
}

// 4. JSONPlaceholder API (Random Post)
export async function fetchPost() {
    try {
        // Fetch a random post between 1 and 100
        const randomId = Math.floor(Math.random() * 100) + 1;
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`);
        if (!response.ok) throw new Error('Failed to fetch post');
        const post = await response.json();
        return { title: post.title, body: post.body };
    } catch (error) {
        console.error('Error in fetchPost:', error);
        throw error;
    }
}
