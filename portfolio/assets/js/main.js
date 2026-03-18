async function loadContent(folder, elementId) {
  const response = await fetch(`/content/${folder}/index.json`);
  const data = await response.json();

  const container = document.getElementById(elementId);

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${item.title}</h3>
      ${item.status ? `<p>Status: ${item.status}</p>` : ""}
      ${item.abstract ? `<p>${item.abstract}</p>` : ""}
    `;

    container.appendChild(div);
  });
}

// Load based on page
if (document.getElementById("research-list")) {
  loadContent("research", "research-list");
}
if (document.getElementById("projects-list")) {
  loadContent("projects", "projects-list");
}
if (document.getElementById("achievements-list")) {
  loadContent("achievements", "achievements-list");
}