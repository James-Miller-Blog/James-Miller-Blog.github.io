// Page configuration. Loaded as a module (script-src 'self'). relayUrl needs its host in connect-src (index.html).
// Placeholders until hosting exists: origin, rpId, credentialId.
export default {
  "origin": "https://james-miller-blog.github.io",
  "rpId": "james-miller-blog.github.io",
  "credentialId": "N0ZCMEJBQTktMEY0RS00QkQ0LThFMzMtQ0IxRTA0Q0VDNzVD",
  "allowedRepos": [
    "JamesMillerBlog/agent-tools",
    "JamesMillerBlog/blog"
  ],
  "apiBase": "https://api.github.com",
  "relayUrl": "https://grant.jamesmiller.blog"
};
