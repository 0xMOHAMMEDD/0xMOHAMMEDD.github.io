// Reserved for future features
// Example: theme toggle, search, filtering posts
console.log("Portfolio loaded");
fetch("data/posts.json")
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("posts");

    posts.forEach(p => {
      container.innerHTML += `
        <div class="post" data-tags="${p.tags.join(',')}">
          <a href="post.html?p=${p.file}">
            <h3>${p.title}</h3>
          </a>
          <small>${p.date}</small><br>
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
      `;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const tagButtons = document.querySelectorAll('.tag-btn');
    const posts = document.querySelectorAll('.post');

    tagButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedTag = this.getAttribute('data-tag');

            // Update active button
            tagButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter posts
            posts.forEach(post => {
                if (selectedTag === 'all') {
                    post.classList.remove('hidden');
                } else {
                    const postTags = post.getAttribute('data-tags').split(',');
                    if (postTags.includes(selectedTag)) {
                        post.classList.remove('hidden');
                    } else {
                        post.classList.add('hidden');
                    }
                }
            });
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
