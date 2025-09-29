(function(){
  const BODY = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const sidebarThemeToggle = document.getElementById('sidebarThemeToggle');
  const chatMessages = document.getElementById('chatMessages');
  const userInput = document.getElementById('userInput');
  const sendButton = document.getElementById('sendButton');
  const typingIndicator = document.getElementById('typingIndicator');
  const suggestions = document.querySelectorAll('.suggestion');

  // API key for the AI service
  const API_KEY = 'bbda309a8354ab544f486db9291b5dcc8e166eeb9da7cdf327c47d26671dcc22';
  
  // Theme toggle function
  function toggleTheme() {
    BODY.classList.toggle('light');
    const updateIcon = (element) => {
      if (element) {
        const i = element.querySelector('i');
        if (i) {
          i.classList.toggle('fa-moon');
          i.classList.toggle('fa-sun');
        }
      }
    };
    updateIcon(themeToggle);
    updateIcon(sidebarThemeToggle);
  }

  // Add a user message to the chat
  function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  // Add a bot message to the chat
  function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  // Show typing indicator
  function showTypingIndicator() {
    typingIndicator.classList.add('active');
    chatMessages.appendChild(typingIndicator);
    scrollToBottom();
  }

  // Hide typing indicator
  function hideTypingIndicator() {
    typingIndicator.classList.remove('active');
  }

  // Scroll to the bottom of the chat
  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Process user input and get AI response
  async function processUserInput(text) {
    if (!text.trim()) return;
    
    // Add user message to chat
    addUserMessage(text);
    
    // Clear input field
    userInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
      // Prepare agricultural context for better responses
      const prompt = `You are an agricultural AI assistant helping farmers. Answer the following farming-related question with practical advice: ${text}`;
      
      // Call AI API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are an agricultural expert AI assistant that provides helpful, accurate, and practical farming advice.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });
      
      const data = await response.json();
      
      // Hide typing indicator
      hideTypingIndicator();
      
      // Add bot response to chat
      if (data.choices && data.choices[0] && data.choices[0].message) {
        addBotMessage(data.choices[0].message.content);
      } else {
        // Fallback response if API call fails
        addBotMessage('I apologize, but I\'m having trouble processing your request right now. Please try again later.');
        console.error('API response error:', data);
      }
    } catch (error) {
      // Hide typing indicator
      hideTypingIndicator();
      
      // Add error message to chat
      addBotMessage('I apologize, but I\'m having trouble connecting to my knowledge base right now. Please try again later.');
      console.error('Error calling AI API:', error);
    }
  }

  // Handle send button click
  sendButton.addEventListener('click', () => {
    processUserInput(userInput.value);
  });

  // Handle enter key press in input field
  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      processUserInput(userInput.value);
    }
  });

  // Handle suggestion clicks
  suggestions.forEach(suggestion => {
    suggestion.addEventListener('click', () => {
      userInput.value = suggestion.textContent;
      processUserInput(userInput.value);
    });
  });

  // Theme toggle event listeners
  if (themeToggle) { themeToggle.addEventListener('click', toggleTheme); }
  if (sidebarThemeToggle) { sidebarThemeToggle.addEventListener('click', toggleTheme); }

  // Focus input field on page load
  userInput.focus();
})();