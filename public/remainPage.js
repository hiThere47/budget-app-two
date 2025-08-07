// STEP 1: Load saved .under-input values from localStorage ('underInputs')
window.addEventListener('DOMContentLoaded', () => {
    const savedValues = JSON.parse(localStorage.getItem('underInputs') || '[]');
    const container = document.querySelector('.input-group[data-section="giving"]');

    savedValues.forEach(value => {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'under-input under-input-giving-receive-remaining';
        input.placeholder = 'Enter amount';
        input.value = value;

        container.appendChild(input);
    });

    applySubtractions(); // <-- STEP 2: AFTER loading inputs, apply subtractions
});

// STEP 2: Apply subtractions from 'subtractions' localStorage object
function applySubtractions() {
    const stored = JSON.parse(localStorage.getItem('subtractions') || '{}');
    const inputs = document.querySelectorAll('.under-input');

    inputs.forEach(input => {
        const value = input.value.trim();
        const match = value.match(/^([a-zA-Z\s]+)\s+(\d+)$/);

        if (match) {
            const label = match[1].trim().toLowerCase(); // "church"
            const originalAmount = parseFloat(match[2]);
            const subtractAmount = stored[label] || 0;
            const newAmount = originalAmount - subtractAmount;

            input.value = `${label} ${newAmount}`;
        }
    });
}

// STEP 3: Add new input on Enter key
document.addEventListener('keydown', function (event) {
    if (
        event.target.classList.contains('under-input') &&
        event.key === 'Enter'
    ) {
        event.preventDefault();

        const currentInput = event.target;
        const newInput = document.createElement('input');
        newInput.type = 'text';
        newInput.className = currentInput.className;
        newInput.placeholder = currentInput.placeholder || '';

        currentInput.parentNode.insertBefore(newInput, currentInput.nextSibling);
        newInput.focus();
    }
});

// STEP 4: Save all .under-input values to localStorage on input change
document.addEventListener('input', function (event) {
    if (event.target.classList.contains('under-input')) {
        saveInputsToLocalStorage();
    }
});

function saveInputsToLocalStorage() {
    const inputs = document.querySelectorAll('.under-input');
    const values = [];

    inputs.forEach(input => {
        values.push(input.value);
    });

    localStorage.setItem('underInputs', JSON.stringify(values));
}






































































//Creates new input boxes on 'Enter' in each section for every under-input
// document.addEventListener('keydown', function (event) {
//     if (
//         event.target.classList.contains('under-input') &&
//         event.key === 'Enter'
//     ) {
//         const inputGroup = event.target.closest('.input-group');
//         const allowedSections = ['giving', 'savings', 'housing', 'transportation', 'food', 'lifestyle', 'insurance-bills', 'debt', 'extra']; // add more as needed
//         const sectionName = inputGroup.dataset.section;
//         const isAllowedGroup = allowedSections.includes(sectionName);


//         if (isAllowedGroup) {
//             event.preventDefault();

//             const currentInput = event.target;
//             const newInput = document.createElement('input');
//             newInput.type = 'text';
//             newInput.className = currentInput.className;
//             newInput.placeholder = currentInput.placeholder || '';
//             currentInput.parentNode.insertBefore(newInput, currentInput.nextSibling);
//             newInput.focus();
//         }
//     }
// });






// window.addEventListener('DOMContentLoaded', () => {
//     const stored = JSON.parse(localStorage.getItem('subtractions') || '{}');

//     const inputs = document.querySelectorAll('.under-input');

//     inputs.forEach(input => {
//         const value = input.value.trim();
//         const match = value.match(/^([a-zA-Z\s]+)\s+(\d+)$/);

//         if (match) {
//             const label = match[1].trim().toLowerCase(); // e.g. "church"
//             const originalAmount = parseFloat(match[2]);
//             const subtractAmount = stored[label] || 0;

//             const newAmount = originalAmount - subtractAmount;

//             input.value = `${label} ${newAmount}`;
//         }
//     });

//     // Optional: clear subtractions after applying
//     // localStorage.removeItem('subtractions');
// });







// // Save input values on every input change
// document.addEventListener('input', function (event) {
//     if (event.target.classList.contains('under-input')) {
//         saveInputsToLocalStorage();
//     }
// });

// // Save all .under-input values into localStorage
// function saveInputsToLocalStorage() {
//     const inputs = document.querySelectorAll('.under-input');
//     const values = [];

//     inputs.forEach(input => {
//         values.push(input.value);
//     });

//     localStorage.setItem('underInputs', JSON.stringify(values));
// }

// // Load saved values on page load
// window.addEventListener('DOMContentLoaded', () => {
//     const savedValues = JSON.parse(localStorage.getItem('underInputs') || '[]');
//     const inputs = document.querySelectorAll('.under-input');

//     savedValues.forEach((value, index) => {
//         if (inputs[index]) {
//             inputs[index].value = value;
//         } else {
//             // If user previously added more inputs, recreate them
//             const container = document.querySelector('.input-group[data-section="giving"] .under-input').parentNode;
//             const newInput = document.createElement('input');
//             newInput.type = 'text';
//             newInput.className = 'under-input under-input-giving-receive-remaining';
//             newInput.placeholder = 'Enter amount';
//             newInput.value = value;
//             container.appendChild(newInput);
//         }
//     });
// });

// // Handle Enter key to add a new input field
// document.addEventListener('keydown', function (event) {
//     if (
//         event.target.classList.contains('under-input') &&
//         event.key === 'Enter'
//     ) {
//         event.preventDefault();

//         const currentInput = event.target;
//         const newInput = document.createElement('input');
//         newInput.type = 'text';
//         newInput.className = currentInput.className;
//         newInput.placeholder = currentInput.placeholder || '';

//         currentInput.parentNode.insertBefore(newInput, currentInput.nextSibling);
//         newInput.focus();
//     }
// });
