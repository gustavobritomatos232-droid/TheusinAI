const API_URL = "http://localhost:5000/api/chat";

const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");


function addMessage(text, type) {

    const message = document.createElement("div");

    message.className =
        type === "user"
            ? "message user"
            : "message ai";

    if (type === "user") {

        message.textContent = text;

    } else {

        message.innerHTML =
            escapeHTML(text).replace(/\n/g, "<br>");

    }

    messages.appendChild(message);

    messages.scrollTop =
        messages.scrollHeight;
}


function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


function loading(value) {

    input.disabled = value;
    sendButton.disabled = value;

    sendButton.textContent =
        value ? "..." : "➤";
}


async function sendMessage() {

    const text =
        input.value.trim();

    if (!text || input.disabled) {
        return;
    }


    addMessage(text, "user");

    input.value = "";

    loading(true);


    try {

        const response =
            await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    message: text
                })

            });


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Erro no servidor."
            );

        }


        addMessage(
            data.response,
            "ai"
        );


    } catch (error) {

        addMessage(
            "⚠️ Não foi possível conectar à THEUSIN AI. Verifique se o backend está rodando.",
            "ai"
        );

        console.error(error);

    } finally {

        loading(false);

        input.focus();

    }
}


sendButton.addEventListener(
    "click",
    sendMessage
);


input.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();

            sendMessage();

        }

    }
);
