function initMap() {
  const dushanbe = {
    lat: 38.5598,
    lng: 68.7870
  };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: dushanbe
  });

  new google.maps.Marker({
    position: dushanbe,
    map: map,
    title: "Dushanbe"
  });
}

function addMessage(text, className) {
  const messages = document.getElementById("messages");

  const div = document.createElement("div");
  div.className = `message ${className}`;
  div.innerText = text;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();

  if (!text) return;

  addMessage("You: " + text, "user");
  input.value = "";

  try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: text
      })
    });

    const data = await response.json();

    addMessage("AI: " + data.reply, "bot");

  } catch (error) {
    addMessage("AI: Connection error", "bot");
  }
}