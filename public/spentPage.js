//Creates new input boxes on 'Enter' in each section for every under-input, once i put this block of code in (lines 109-138) the local storage was working
document.addEventListener('keydown', function (event) {
    if (
        event.target.classList.contains('under-input') &&
        event.key === 'Enter'
    ) {
        const inputGroup = event.target.closest('.input-group');
        const allowedSections = ['giving', 'savings', 'housing', 'transportation', 'food', 'lifestyle', 'insurance-bills', 'debt', 'extra']; // add more as needed
        const sectionName = inputGroup.dataset.section;
        const isAllowedGroup = allowedSections.includes(sectionName);


        if (isAllowedGroup) {
            event.preventDefault();

            const currentInput = event.target;
            // Create new container for input + button
            const newContainer = document.createElement('div');
            newContainer.classList.add('under-inputs-container');

            // Create the input
            const newInput = document.createElement('input');
            newInput.type = 'text';
            newInput.className = 'under-input';
            newInput.placeholder = 'Enter amount';

            // Create the corresponding button
            const newButton = document.createElement('button');
            newButton.className = 'subtract-corresponding';
            newButton.textContent = 'Subtract from Receiver';

            // Append input and button to new container
            newContainer.appendChild(newInput);
            newContainer.appendChild(newButton);

            // Insert the new container after the current one
            const currentContainer = currentInput.closest('.under-inputs-container');
            currentContainer.parentNode.insertBefore(newContainer, currentContainer.nextSibling);

            // Auto-focus the new input
            newInput.focus();

        }
    }
});






document.addEventListener('click', function (event) {
    if (event.target.classList.contains('subtract-corresponding')) {
        const input = event.target.previousElementSibling;
        const value = input.value.trim();

        // Extract key and amount using RegEx
        const match = value.match(/^([a-zA-Z\s]+)\s+(\d+)$/);
        if (match) {
            const label = match[1].trim().toLowerCase(); // e.g. "church"
            const amount = parseFloat(match[2]); // e.g. 30

            // Save to localStorage
            let stored = JSON.parse(localStorage.getItem('subtractions') || '{}');
            stored[label] = (stored[label] || 0) + amount;
            localStorage.setItem('subtractions', JSON.stringify(stored));

            // Optional: Give feedback
            input.style.backgroundColor = '#e6ffe6';
        } else {
            alert("Please format as: label amount (e.g. 'church 30')");
        }
    }
});


