let count = 0;
    const countText = document.getElementById('countText');
    const numInput = document.getElementById('numInput');


    document.getElementById('sendBtn').addEventListener('click', () => {
      if (numInput.value !== '') {
        count = Number(numInput.value);
        countText.textContent = count;
      }
    });


    document.getElementById('plusBtn').addEventListener('click', () => {
      count++;
      countText.textContent = count;
    });


    document.getElementById('minusBtn').addEventListener('click', () => {
      count--;
      countText.textContent = count;
    });

    
    document.getElementById('colorInput').addEventListener('input', (e) => {
      countText.style.color = e.target.value;
    });