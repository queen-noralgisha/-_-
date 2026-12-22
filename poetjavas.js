const poets = {
  ghazi: { key: "ghazi_votes" },
  antar: { key: "antar_votes" },
  ahmad: { key: "ahmad_votes" },
};

function getVoteCount(key) {
  const storedCount = Number.parseInt(localStorage.getItem(key) ?? "0", 10);
  return Number.isSafeInteger(storedCount) && storedCount >= 0 ? storedCount : 0;
}

function updateVoteChart() {
  const rows = [...document.querySelectorAll("[data-vote-poet]")];
  if (rows.length === 0) {
    return;
  }

  const counts = Object.fromEntries(
    Object.entries(poets).map(([name, poet]) => [name, getVoteCount(poet.key)]),
  );
  const totalVotes = Object.values(counts).reduce((total, count) => total + count, 0);

  for (const row of rows) {
    const name = row.dataset.votePoet;
    const count = counts[name] ?? 0;
    const percentage = totalVotes === 0 ? 0 : (count / totalVotes) * 100;
    const bar = row.querySelector("[data-vote-bar]");
    const value = row.querySelector("[data-vote-value]");

    bar.style.width = `${percentage}%`;
    bar.setAttribute("aria-valuenow", percentage.toFixed(1));
    value.textContent = `${percentage.toFixed(1)}%`;
  }
}

const currentPoet = poets[document.body.dataset.poet];
document.querySelector(".yes")?.addEventListener("click", () => {
  if (!currentPoet) {
    return;
  }

  localStorage.setItem(currentPoet.key, String(getVoteCount(currentPoet.key) + 1));
});

window.addEventListener("storage", updateVoteChart);
updateVoteChart();