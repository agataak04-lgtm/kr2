// Текст из JSON передаём через textContent, чтобы браузер отобразил его как текст.
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function link(text, url) {
  const node = element("a", text);
  node.href = url;
  return node;
}

function showSchedule(container, sessions) {
  for (const session of sessions) {
    const card = document.createElement("article");
    card.append(element("p", session.day), element("h3", session.name),
      element("p", session.time), link("План занятия", session.url));
    container.append(card);
  }
}

function showAuthor(container, author) {
  const goals = document.createElement("ul");
  for (const goal of author.goals) goals.append(element("li", goal));
  container.append(element("p", author.story), element("p", author.outside),
    element("h2", "Мои цели"), goals);
}

// defer в HTML гарантирует, что контейнер страницы уже существует.
async function loadData(id, path, render) {
  const container = document.getElementById(id);
  if (!container) return;
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error("HTTP " + response.status);
    render(container, await response.json());
  } catch (error) {
    container.textContent = "Не удалось загрузить данные. Обновите страницу или откройте сайт через HTTP-сервер.";
    console.error(error);
  }
}

loadData("schedule", "data/schedule.json", showSchedule);
loadData("author-story", "data/author.json", showAuthor);
