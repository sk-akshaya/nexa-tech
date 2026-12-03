const loadingSpinner = document.getElementById("loadingSpinner");
const errorAlert = document.getElementById("errorAlert");
const postsContainer = document.getElementById("postsContainer");
async function fetchPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }
    const posts = await response.json();
    const limitedPosts = posts.slice(0, 8);
    postsContainer.innerHTML = limitedPosts.map(post => `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.body}</p>
          </div>
        </div>
      </div>
    `).join("");
  } catch (error) {
    errorAlert.classList.remove("d-none");
    console.log("Error:", error);
  } finally {
    loadingSpinner.classList.add("d-none");
  }
}
fetchPosts();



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

