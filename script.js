   const textarea = document.getElementById('text-input');
    const charCount = document.getElementById('char-count');
    const limit = 50;

    textarea.addEventListener('input', () => {
      let text = textarea.value;

      // Prevent typing beyond 50 characters
      if (text.length > limit) {
        text = text.slice(0, limit);
        textarea.value = text;
      }

      const count = text.length;
      charCount.textContent = `Character Count: ${count}/50`;

      // Change color when limit is reached
      if (count === limit) {
        charCount.classList.add('limit-reached');
      } else {
        charCount.classList.remove('limit-reached');
      }
    });  