// Description, language, and stars of the repositories of _includes/repo_card.html, from the GitHub API. Without them
// (GitHub allows 60 requests an hour) the card keeps only its name. They are kept for a day in the browser.
(function () {
  var STORE = 'repo-cards-v2';
  var DAY = 24 * 60 * 60 * 1000;
  var stored = {};
  try { stored = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (error) { /* private window */ }

  function load(repo) {
    var known = stored[repo];
    if (known && Date.now() - known.time < DAY) return Promise.resolve(known);
    return fetch('https://api.github.com/repos/' + repo).then(function (response) {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    }).then(function (data) {
      stored[repo] = { time: Date.now(), description: data.description, language: data.language, stars: data.stargazers_count };
      try { localStorage.setItem(STORE, JSON.stringify(stored)); } catch (error) { /* private window */ }
      return stored[repo];
    }).catch(function () { return known; });   // better an old description than none
  }

  function fill(card, info) {
    card.querySelector('.repo-desc').textContent = info.description || '';
    card.querySelector('.repo-lang').textContent = info.language || '';
    card.querySelector('.repo-stars').textContent = info.stars ? '★ ' + info.stars : '';
  }

  var cards = {};
  document.querySelectorAll('.repo-card').forEach(function (card) {
    (cards[card.dataset.repo] = cards[card.dataset.repo] || []).push(card);
  });
  Object.keys(cards).forEach(function (repo) {
    load(repo).then(function (info) {
      if (info) cards[repo].forEach(function (card) { fill(card, info); });
    });
  });
})();
