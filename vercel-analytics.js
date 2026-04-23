(function() {
  // Vercel Web Analytics integration for Mintlify
  // Injects @vercel/analytics using the vanilla JavaScript approach
  
  // Check if analytics is already loaded to avoid duplicates
  if (window.va) {
    return;
  }

  // Create and inject the Vercel Analytics script
  var script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  
  // Append to head for optimal loading
  document.head.appendChild(script);
})();
