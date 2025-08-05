document.addEventListener("DOMContentLoaded", () => {
  //Estructura del chat
  const chatForm = document.getElementById("chat-form");
  const chatWindow = document.getElementById("chat-window");
  const messageInput = document.getElementById("message-input");
  const chatContainer = document.getElementById("chat-container");
  const chatIcon = document.getElementById("chat-icon");

  function addMessage(text, className) {
    //Agregar el mensaje
    const messageElement = document.createElement("div"); //Crea un div
    messageElement.classList.add("message", className); //clases mensaje y classname
    messageElement.textContent = text; //Asigna un texto proporcionado
    chatWindow.appendChild(messageElement); //agrega el texto a la ventana del chat
    chatWindow.scrollTop = chatWindow.scrollHeight; //permite scroll
  }

  //Mensaje inicial
  function displayInitialMessages() {
    const initialMessages = [
      //mensajes iniciales que se muestran en el chat
      "Hello, welcome to our FAQ chatbot",
      "Please select an option:",
      "1. Can I make changes to the project after I have started?",
      "2. Can I pay in installments for the software development?",
      "3. Do you offer consulting services before starting a project?",
    ];

    initialMessages.forEach((message, index) => {
      //maneja el tiempo es un segundo
      setTimeout(() => addMessage(message, "bot"), index * 1000);
    });
  }

  //Maneja los mensajes que ingresa el usuario
  function handleChat(event) {
    event.preventDefault();
    const messageText = messageInput.value.trim();
    if (messageText !== "") {
      addMessage(messageText, "mine");
      messageInput.value = "";

      //Respuestas a la opcion que elija el usuario
      const responses = {
        1: "Yes, we understand that the needs during development may change, so we allow changes to the project.",
        2: "Yes, we offer payment options in installments to adapt to the needs of our customers, generally the payment is divided into several parts, planning, development and final delivery",
        3: "Yes, we offer consulting services to help you define the details of your project before starting the development.",
      };

      //manejo de respuestas de las opciones
      let responseMessage;
      switch (
        messageText //Selectivas multiples
      ) {
        case "1":
        case "2":
        case "3":
          responseMessage = responses[messageText];
          break;
        default:
          responseMessage =
            "Opción no válida, por favor ingrese una opción (1-8).";
      }
      addMessage(responseMessage, "bot");
    }
  }

  chatForm.addEventListener("submit", handleChat);

  // Cambia el ícono del chat al abrir/cerrar
  chatIcon.addEventListener("click", () => {
    if (
      chatContainer.style.display === "none" ||
      chatContainer.style.display === ""
    ) {
      chatContainer.style.display = "block";
      chatIcon.textContent = "❌"; // Cambia el ícono al abrir
      if (!chatForm.hasAttribute("data-initialized")) {
        displayInitialMessages();
        chatForm.setAttribute("data-initialized", true);
      }
    } else {
      chatContainer.style.display = "none";
      chatIcon.textContent = "💬"; // Cambia el ícono al cerrar
    }
  });

  closeChatBtn.addEventListener("click", function () {
    chatContainer.style.display = "none";
    chatIcon.textContent = "💬"; // Cambia el ícono al cerrar desde el botón
  });
});
