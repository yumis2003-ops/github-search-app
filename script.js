document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const userCard = document.getElementById('userCard');
    const loading = document.getElementById('loading');
    const errorMsg = document.getElementById('error');

    // DOM Elements for user data
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');
    const userLogin = document.getElementById('userLogin');
    const userBio = document.getElementById('userBio');
    const userRepos = document.getElementById('userRepos');
    const userFollowers = document.getElementById('userFollowers');
    const userFollowing = document.getElementById('userFollowing');
    const userProfileBtn = document.getElementById('userProfileBtn');

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    async function performSearch() {
        const username = searchInput.value.trim();
        if (!username) return;

        // Reset UI
        userCard.classList.remove('active');
        errorMsg.classList.remove('active');
        loading.classList.add('active');

        try {
            const response = await fetch(`https://api.github.com/users/${username}`);
            
            if (!response.ok) {
                throw new Error('User not found');
            }

            const data = await response.json();
            
            // Populate data
            userAvatar.src = data.avatar_url;
            userName.textContent = data.name || data.login;
            userLogin.textContent = `@${data.login}`;
            userBio.textContent = data.bio || 'No bio available.';
            userRepos.textContent = data.public_repos;
            userFollowers.textContent = data.followers;
            userFollowing.textContent = data.following;
            userProfileBtn.href = data.html_url;

            // Show card
            loading.classList.remove('active');
            userCard.classList.add('active');

        } catch (error) {
            loading.classList.remove('active');
            errorMsg.classList.add('active');
        }
    }
});
