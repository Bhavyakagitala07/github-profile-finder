const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("username");
const profile = document.getElementById("profile");

function getProfile() {

    const username = usernameInput.value.trim();

    if (username === "") {
        alert("Please enter a GitHub username");
        return;
    }

    fetch(`https://api.github.com/users/${username}`)

    .then(response => {

        if(!response.ok){

            throw new Error("User not found");

        }

        return response.json();

    })

    .then(data => {

        profile.innerHTML = `

        <div class="card">

            <img src="${data.avatar_url}" class="avatar">

            <h2>${data.name || data.login}</h2>

            <p><strong>@${data.login}</strong></p>

            <p>${data.bio || "No Bio Available"}</p>

            <div class="stats">

                <div>

                    <h3>${data.followers}</h3>

                    <p>Followers</p>

                </div>

                <div>

                    <h3>${data.following}</h3>

                    <p>Following</p>

                </div>

                <div>

                    <h3>${data.public_repos}</h3>

                    <p>Repos</p>

                </div>

            </div>

            <p><strong>Location:</strong> ${data.location || "Not Available"}</p>

            <p><strong>Company:</strong> ${data.company || "Not Available"}</p>

            <p><strong>Website:</strong> ${data.blog || "Not Available"}</p>

            <a href="${data.html_url}" target="_blank">

            Visit GitHub Profile

            </a>

        </div>

        `;

    })

    .catch(error => {

        profile.innerHTML = `

        <div class="error">

            ${error.message}

        </div>

        `;

    });

}

searchBtn.addEventListener("click", getProfile);

usernameInput.addEventListener("keypress", function(event){

    if(event.key==="Enter"){

        getProfile();

    }

});