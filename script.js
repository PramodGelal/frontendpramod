let stompClient = null;

function connect() {
  const socket = new SockJS('http://localhost:8080/chat');
  stompClient = Stomp.over(socket);
  stompClient.connect({}, function () {
    stompClient.subscribe('/topic/messages', function (message) {
      const msg = JSON.parse(message.body);
      document.getElementById("chatBox").innerHTML += `<p><strong>${msg.sender}:</strong> ${msg.content}</p>`;
    });
  });
}

function sendMessage() {
  const sender = document.getElementById("sender").value;
  const content = document.getElementById("msgInput").value;
  stompClient.send("/app/send", {}, JSON.stringify({ sender, content }));
  document.getElementById("msgInput").value = '';
}

connect();
