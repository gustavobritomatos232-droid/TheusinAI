const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");

function addMessage(text, type) {
    const wrapper = document.createElement("div");

    wrapper.className =
        type === "user"
            ? "message user-message"
            : "message ai-message";

    if (type === "user") {
        wrapper.innerHTML = `
            <div class="bubble">
                ${escapeHtml(text)}
            </div>
        `;
    } else {
        wrapper.innerHTML = `
            <div class="avatar">✦</div>
            <div class="bubble">
                ${escapeHtml(text).replace(/\n/g, "<br>")}
            </div>
        `;
    }

    messages.appendChild(wrapper);

    messages.scrollTop = messages.scrollHeight;
}


function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}


function setLoading(loading) {
    input.disabled = loading;
    sendButton.disabled = loading;

    if (loading) {
        sendButton.textContent = "…";
    } else {
        sendButton.textContent = "➤";
    }
}


async function sendMessage() {

    const message = input.value.trim();

    if (!message) {
        return;
    }

    addMessage(message, "user");

    input.value = "";

    setLoading(true);

    try {

        const response = await fetch(
            "http://localhost:5000/api/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: message
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Erro no servidor."
            );
        }

        addMessage(data.response, "ai");

    } catch (error) {

        addMessage(
            "Não consegui conectar ao servidor da THEUSIN AI. Verifique se o backend está rodando.",
            "ai"
        );

        console.error(error);

    } finally {

        setLoading(false);
        input.focus();

    }
}


sendButton.addEventListener(
    "click",
    sendMessage
);


input.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    }
);
