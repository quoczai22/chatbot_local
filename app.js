const messagesEl = document.querySelector("#messages");
const form = document.querySelector("#chatForm");
const input = document.querySelector("#messageInput");
const clearButton = document.querySelector("#clearChat");

const STORAGE_KEY = "local-chat-box-messages";

const defaultMessages = [
  {
    role: "bot",
    text: "Xin chao. Day la chat box local, chay truc tiep trong trinh duyet cua ban.",
  },
];

let messages = loadMessages();

renderMessages();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    return;
  }

  addMessage("user", text);
  input.value = "";
  resizeInput();

  window.setTimeout(() => {
    addMessage("bot", getLocalReply(text));
  }, 350);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

input.addEventListener("input", resizeInput);

clearButton.addEventListener("click", () => {
  messages = [...defaultMessages];
  saveMessages();
  renderMessages();
  input.focus();
});

function addMessage(role, text) {
  messages.push({ role, text });
  saveMessages();
  renderMessages();
}

function renderMessages() {
  messagesEl.replaceChildren(
    ...messages.map((message) => {
      const bubble = document.createElement("article");
      bubble.className = `message ${message.role}`;
      bubble.textContent = message.text;
      return bubble;
    }),
  );

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function loadMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : [...defaultMessages];
  } catch {
    return [...defaultMessages];
  }
}

function saveMessages() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

function resizeInput() {
  input.style.height = "auto";
  input.style.height = `${input.scrollHeight}px`;
}

function getLocalReply(text) {
  const normalized = text.toLowerCase();

  if (normalized.includes("xin chao") || normalized.includes("hello") || normalized.includes("hi")) {
    return "Xin chao. Ban muon minh ho tro noi dung gi?";
  }

  if (normalized.includes("cam on") || normalized.includes("thanks")) {
    return "Khong co gi. Lich su chat nay duoc luu local tren trinh duyet.";
  }

  if (normalized.includes("xoa")) {
    return "Ban co the bam nut mui ten vong o goc tren ben phai de xoa lich su.";
  }

  return `Minh da nhan: "${text}"`;
}
