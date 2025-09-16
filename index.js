const methods = [
    { name: "push", description: "додає елементи у кінець" },
    { name: "map", description: "робить новий масив із результатів функції для кожного елемента" },
    { name: "forEach", description: "робить дію з кожним елементом масиву" },
    { name: "filter", description: "робить новий масив з елементів, що проходять умову" },
    { name: "shift", description: "видаляє перший елемент масиву" },
    { name: "unshift", description: "додає елементи на початок масиву" },
    { name: "pop", description: "видаляє останній елемент масиву" },
    { name: "splice", description: "додає або видаляє елементи в будь-якому місці масиву" },
    { name: "slice", description: "робить копію частини масиву" },
    { name: "includes", description: "перевіряє, чи є елемент у масиві" },
  ];
  
  // генеруємо список з кнопками
  const methodsList = methods.map((method, index) => {
    return `
      <li>
        <h2>${method.name}</h2>
        <button class="open-btn" data-index="${index}">Open details</button>
      </li>
    `;
  }).join("");
  
  const container = document.getElementById('methods-container');
  container.innerHTML = `<ul>${methodsList}</ul>`;
  
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const closeBtn = document.querySelector(".close");
  
  function openModal(name, description) {
    modalTitle.textContent = name;
    modalDescription.textContent = description;
    modal.style.display = "flex";
  }
  
  container.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {
      const name = e.target.previousElementSibling.textContent;
      const method = methods.find(m => m.name === name);
      openModal(method.name, method.description);
    }
  });
  
  closeBtn.addEventListener(('click'), () => {
    modal.style.display = "none"
  })
  