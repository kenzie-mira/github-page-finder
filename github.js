const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const searchContainer = document.getElementById("search-container")
const nameElement = document.getElementById("name");
const usernameElement = document.getElementById("username");
const avatarElement = document.getElementById("avatar");
const repos = document.getElementById('repos');
const followers = document.getElementById('followers');
const bio = document.getElementById('bio');
const date = document.getElementById('date');
const following = document.getElementById('following')
const locationElement = document.getElementById('location')

searchBtn.addEventListener("click", async () => {
    const username = searchInput.value;
    if (username === "") {
        searchInput.placeholder = "Enter a github account"
        searchInput.classList.add('error')
        return
    }
    fetch(`https://api.github.com/users/${username}`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            if (username) {
                nameElement.innerHTML = data.name;
                usernameElement.innerHTML = `@${data.login}`;
                bio.innerHTML = data.bio;
                repos.innerHTML = data.public_repos;
                followers.innerHTML = data.followers;
                avatarElement.src = data.avatar_url;
                followers.innerHTML = data.followers;
                following.innerHTML = data.following;
                date.innerHTML = new Date(data.created_at).toDateString();
                locationElement.innerText = data.location || "Not Available";
            }
        })
});