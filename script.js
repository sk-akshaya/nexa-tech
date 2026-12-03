const apiURL = "https://jsonplaceholder.typicode.com/posts";
const loadingSpinner = document.getElementById("loadingSpinner");
const errorAlert = document.getElementById("errorAlert");
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");

let allPosts = [];

async function loadPosts() {
    try {
        loadingSpinner.classList.remove("d-none");
        errorAlert.classList.add("d-none");

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const posts = await response.json();
        allPosts = posts.slice(0, 8);
        displayPosts(allPosts);
    } catch (error) {
        errorAlert.classList.remove("d-none");
        console.error("Error:", error);
    } finally {
        loadingSpinner.classList.add("d-none");
    }
}
function displayPosts(posts) {
    if (posts.length === 0) {
        postsContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">No posts found.</p>
            </div>
        `;
        return;
    }
    postsContainer.innerHTML = posts.map(post => `
        <div class="col-12 col-md-6 col-lg-3">
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <span class="badge bg-warning text-dark mb-2">
                        Post ${post.id}
                    </span>
                    <h5 class="card-title">${post.title}</h5>
                    <p class="card-text">${post.body}</p>
                </div>
            </div>
        </div>
    `).join("");
}

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();
    const filteredPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(searchText) ||
        post.body.toLowerCase().includes(searchText)
    );
    displayPosts(filteredPosts);
});

loadPosts();
const contactForm = document.getElementById("contactForm");
const successAlert = document.getElementById("successAlert");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        successAlert.classList.add("d-none");
    } else {
        successAlert.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
    }
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});