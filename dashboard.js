document.addEventListener('DOMContentLoaded', () => {
    // 1. Chat Item Interaction
    const chatItems = document.querySelectorAll('.chat-item');

    chatItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove 'active' class from all items
            chatItems.forEach(i => i.classList.remove('active'));
            
            // Add 'active' class to the clicked item
            this.classList.add('active');

            // Update the chat header text
            const chatHeader = document.querySelector('.chat-header h6');
            if (chatHeader) {
                // Get the text content of the clicked chat item
                const title = this.textContent; 
                chatHeader.textContent = `${title} — Conversation`;
            }
        });
    });

    // 2. Message Sending Logic
    const sendButton = document.querySelector('.chat-input .btn-primary');
    const messageInput = document.querySelector('.chat-input textarea');
    const chatMessagesContainer = document.querySelector('.chat-messages');

    if (sendButton && messageInput && chatMessagesContainer) {
        sendButton.addEventListener('click', sendMessage);
        
        // Allow sending message with Enter key (but not Shift+Enter)
        messageInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault(); // Prevents newline
                sendMessage();
            }
        });
    }

    function sendMessage() {
        const messageText = messageInput.value.trim();

        if (messageText) {
            console.log("User Message Sent:", messageText);

            const newMessage = document.createElement('div');
            newMessage.classList.add('message', 'user');
            newMessage.textContent = messageText;

            chatMessagesContainer.appendChild(newMessage);

            setTimeout(() => {
                const botResponse = document.createElement('div');
                botResponse.classList.add('message', 'bot');
                botResponse.textContent = "Thank you for your message. How else can I assist you?";
                chatMessagesContainer.appendChild(botResponse);
                
                chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
            }, 500); 

            messageInput.value = '';

            chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
        }
    }
});