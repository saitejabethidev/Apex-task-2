
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");
  const formMsg = document.getElementById("formMsg");

  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const message = messageField.value.trim();

  [nameField, emailField, messageField].forEach((input) => {
    input.style.borderColor = "#ced6e0";
  });

  if (!name || !email || !message) {
    formMsg.textContent = "⚠️ All fields are required!";
    formMsg.style.color = "#ff4757";
    [nameField, emailField, messageField].forEach((input) => {
      if (!input.value.trim()) input.style.borderColor = "#ff6b81";
    });
    return showTempMessage();
  }

  const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  if (!emailRegex.test(email)) {
    formMsg.textContent = "❌ Invalid email address!";
    formMsg.style.color = "#e84118";
    emailField.style.borderColor = "#e84118";
    return showTempMessage();
  }

  formMsg.textContent = "✅ Message sent successfully!";
  formMsg.style.color = "#2ed573";
  this.reset();

  return showTempMessage();
});

function showTempMessage() {
  const formMsg = document.getElementById("formMsg");
  formMsg.style.opacity = "1";
  setTimeout(() => {
    formMsg.style.opacity = "0";
  }, 3000);
}

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const delBtn = document.createElement("span");
  delBtn.textContent = "✖";
  delBtn.style.color = "#d63031";
  delBtn.style.float = "right";
  delBtn.style.cursor = "pointer";
  delBtn.title = "Remove task";

  delBtn.onclick = () => {
    if (confirm("🗑️ Are you sure you want to remove this task?")) {
      li.classList.add("fade-out");
      setTimeout(() => li.remove(), 300); // smooth removal
    }
  };

  li.appendChild(delBtn);
  li.classList.add("task-item");
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

