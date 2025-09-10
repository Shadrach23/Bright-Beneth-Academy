// replace_content.js
// Script to replace placeholders in HTML files using content.json
// Usage: Run in browser console or adapt for Node.js as needed

fetch('content.json')
  .then(res => res.json())
  .then(content => {
    Object.entries(content).forEach(([key, value]) => {
      // Replace visible placeholders
      document.body.innerHTML = document.body.innerHTML.replaceAll(`REPLACE_WITH_${key}`, value);
      // Optionally, replace HTML comments if needed
      // document.body.innerHTML = document.body.innerHTML.replaceAll(`<!-- PLACEHOLDER: ${key} -->`, '');
    });
  });
// Note: For static sites, use a build tool or manual find/replace for production.
