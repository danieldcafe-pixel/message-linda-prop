const CONFIG = {
  recipient: "Linda",
  sender: "Shona",
  defaultMessage: "WE'VE BEEN KIDNAPPED IN OUR OWN HOUSE. CALL THE POLICE IMMEDIATELY!",
  connectionLossDelay: 1100,
  failureDelay: 1950
};

const composer = document.getElementById("composer");
const input = document.getElementById("messageInput");
const messageRow = document.getElementById("messageRow");
const messageBubble = document.getElementById("messageBubble");
const sentMessage = document.getElementById("sentMessage");
const messageTime = document.getElementById("messageTime");
const pendingIcon = document.getElementById("pendingIcon");
const errorState = document.getElementById("errorState");
const sendButton = document.getElementById("sendButton");
const sendButtonText = document.getElementById("sendButtonText");
const backButton = document.querySelector(".back-button");
const wifiIcon = document.getElementById("wifiIcon");
const connectionBanner = document.getElementById("connectionBanner");

let sequenceToken = 0;
let phase = "ready";

document.body.addEventListener("scroll", () => {
  document.body.scrollTop = 0;
});

function formatTime(date = new Date()) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function resetForRetake() {
  sequenceToken += 1;
  phase = "ready";
  messageRow.classList.remove("is-visible");
  messageRow.classList.add("is-hidden");
  messageBubble.classList.remove("is-failed");
  errorState.classList.remove("is-visible");
  pendingIcon.className = "status-icon";
  pendingIcon.setAttribute("aria-label", "");
  connectionBanner.classList.remove("is-visible");
  wifiIcon.classList.remove("is-offline");
  sendButton.classList.remove("is-sending", "is-error");
  sendButton.disabled = false;
  sendButtonText.textContent = "Send Message";
  input.disabled = false;
  input.value = CONFIG.defaultMessage;
  input.focus();
}

function runSequence(message) {
  const token = ++sequenceToken;
  phase = "sending";

  sentMessage.textContent = message;
  messageTime.textContent = formatTime();
  errorState.classList.remove("is-visible");
  messageBubble.classList.remove("is-failed");
  pendingIcon.className = "status-icon is-sending";
  pendingIcon.setAttribute("aria-label", "Sending");

  messageRow.classList.remove("is-hidden");
  requestAnimationFrame(() => messageRow.classList.add("is-visible"));

  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;
  sendButton.classList.add("is-sending");
  sendButtonText.textContent = "Sending...";

  window.setTimeout(() => {
    if (token !== sequenceToken) return;
    wifiIcon.classList.add("is-offline");
    connectionBanner.classList.add("is-visible");
  }, CONFIG.connectionLossDelay);

  window.setTimeout(() => {
    if (token !== sequenceToken) return;

    phase = "failed";
    pendingIcon.className = "status-icon is-failed";
    pendingIcon.setAttribute("aria-label", "Not sent");
    messageBubble.classList.add("is-failed");
    errorState.classList.add("is-visible");
    sendButton.disabled = false;
    sendButton.classList.remove("is-sending");
    sendButton.classList.add("is-error");
    sendButtonText.textContent = "Try Again";
  }, CONFIG.failureDelay);
}

composer.addEventListener("submit", (event) => {
  event.preventDefault();

  if (phase === "failed") {
    resetForRetake();
    return;
  }

  const message = input.value.trim();
  if (!message) {
    input.focus();
    return;
  }

  runSequence(message);
});

function autoResize(){
  input.style.height="72px";
  input.style.height=input.scrollHeight+"px";
}
input.addEventListener("input",autoResize);
window.addEventListener("load",autoResize);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    resetForRetake();
  }
});

backButton.addEventListener("click", () => {
  window.location.href = "contacts.html";
});

resetForRetake();
