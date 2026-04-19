function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

/* TODO */
function addTask() {
  let input = document.getElementById("taskInput");
  if (!input.value) return;

  let li = document.createElement("li");
  li.textContent = input.value;

  let btn = document.createElement("button");
  btn.textContent = "✔ Done";
  btn.onclick = () => li.style.textDecoration = "line-through";

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

/* GALLERY */
function addImage() {
  let url = document.getElementById("imgInput").value;
  if (!url) return;

  let img = document.createElement("img");
  img.src = url;

  document.getElementById("galleryBox").appendChild(img);
}

/* CONTACT */
function submitForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("message").value;

  if (!name || !email || !msg) {
    document.getElementById("formMsg").innerText = "❌ Fill all fields!";
    return;
  }

  if (!email.includes("@")) {
    document.getElementById("formMsg").innerText = "❌ Invalid email!";
    return;
  }

  document.getElementById("formMsg").innerText = "✨ Message Sent!";
}