const md = window.markdownit({
    html: true,
    linkify: true,
    typographer: true,
    highlight: function(str, lang) {
        if (lang && typeof hljs !== 'undefined') {
            try {
                return hljs.highlight(str, { language: lang, ignoreIllegals: true }).value;
            } catch (__) {}
        }
        return md.utils.escapeHtml(str);
    }
});

// Get markdown file from query parameter or use default
const params = new URLSearchParams(window.location.search);
const postFile = params.get('file') || 'can-bus-fundamentals.md';

// Fetch and render markdown
fetch(postFile)
    .then(response => {
        if (!response.ok) throw new Error('File not found');
        return response.text();
    })
    .then(markdown => {
        // Parse metadata (front matter)
        const lines = markdown.split('\n');
        let metadata = {};

        // Extract metadata from markdown (lines 2-5)
        lines.slice(1, 5).forEach(line => {
            if (line.includes('Tags:')) {
                metadata.tags = line.replace('**Tags:**', '').trim();
            }
            if (line.includes('Date:')) {
                metadata.date = line.replace('**Date:**', '').trim();
            }
            if (line.includes('Author:')) {
                metadata.author = line.replace('**Author:**', '').trim();
            }
        });

        // Render markdown to HTML
        const html = md.render(markdown);
        
        // Create post container matching style.css
        const postContainer = document.createElement('div');
        postContainer.className = 'post-container';
        postContainer.innerHTML = html;
        
        document.getElementById('post-content').innerHTML = '';
        document.getElementById('post-content').appendChild(postContainer);

        // Add metadata display at top
        const metaDiv = document.createElement('div');
        metaDiv.className = 'post-meta';
        
        let metaHTML = '';
        if (metadata.date) {
            metaHTML += `<div style="margin-bottom: 0.5rem;"><span style="color: #22c55e;">$</span> <strong>Published:</strong> ${metadata.date}</div>`;
        }
        if (metadata.author) {
            metaHTML += `<div style="margin-bottom: 0.5rem;"><span style="color: #22c55e;">$</span> <strong>Author:</strong> ${metadata.author}</div>`;
        }
        if (metadata.tags) {
            metaHTML += `<div style="margin-top: 1rem;"><span style="color: #22c55e;">$</span> <strong>Tags:</strong> <span class="post-tags">`;
            metadata.tags.split(',').forEach(tag => {
                metaHTML += `<span class="tag">${tag.trim()}</span>`;
            });
            metaHTML += `</span></div>`;
        }
        
        metaDiv.innerHTML = metaHTML;
        postContainer.insertBefore(metaDiv, postContainer.firstChild);

        // Update page title
        const h1 = postContainer.querySelector('h1');
        if (h1) {
            document.title = h1.textContent + ' - Mohammed Security Portfolio';
        }

        // Highlight code blocks
        if (typeof hljs !== 'undefined') {
            postContainer.querySelectorAll('pre code').forEach(el => {
                hljs.highlightElement(el);
            });
        }
    })
    .catch(error => {
        document.getElementById('post-content').innerHTML = 
            `<div style="border-left: 3px solid #ef4444; padding: 1rem; background: #111827;">
                <p style="color: #f87171;"><span style="color: #ef4444;">$</span> <strong>Error loading post:</strong></p>
                <p style="color: #8b949e; margin: 0.5rem 0;">${error.message}</p>
                <p style="color: #8b949e; margin: 0;">Make sure the markdown file exists in the posts folder.</p>
             </div>`;
    });