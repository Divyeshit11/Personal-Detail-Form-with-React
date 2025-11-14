

'use strict';

// -------------------------
// Select page elements
// -------------------------
const form = document.querySelector('#detail-form');         // user form
const tableBody = document.querySelector('#summary-table tbody'); // table body for entries

// Theme buttons
const standardTheme = document.querySelector('.standard-theme');
const lightTheme = document.querySelector('.light-theme');
const darkerTheme = document.querySelector('.darker-theme');

// -------------------------
// Theme Button Clicks
// -------------------------
standardTheme.addEventListener('click', () => changeTheme('standard'));
lightTheme.addEventListener('click', () => changeTheme('light'));
darkerTheme.addEventListener('click', () => changeTheme('darker'));

// Load saved theme from localStorage (or fallback to standard)
let savedTheme = localStorage.getItem('savedTheme') || 'standard';
changeTheme(savedTheme);

// -------------------------
// Handle Form Submission
// -------------------------
form.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent page reload

    // Collect all form fields into an object
    const data = new FormData(form);
    const entry = {};

    // Handle multiple values (checkbox, multi-select)
    data.forEach((value, key) => {
        if (entry[key]) {
            if (Array.isArray(entry[key])) {
                entry[key].push(value);
            } else {
                entry[key] = [entry[key], value];
            }
        } else {
            entry[key] = value;
        }
    });

    // Save entry to localStorage
    saveEntry(entry);

    // Add row to table
    addEntryToTable(entry);

    // Reset form fields
    form.reset();
});

// -------------------------
// Load existing entries on page load
// -------------------------
document.addEventListener('DOMContentLoaded', () => {
    let entries = JSON.parse(localStorage.getItem('entries')) || [];
    entries.forEach(entry => addEntryToTable(entry));
});

// -------------------------
// Save entry to localStorage
// -------------------------
function saveEntry(entry) {
    let entries = JSON.parse(localStorage.getItem('entries')) || [];
    entries.push(entry);
    localStorage.setItem('entries', JSON.stringify(entries));
}

// -------------------------
// Add entry as a table row
// -------------------------
function addEntryToTable(entry) {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${entry.fullname || '-'}</td>
        <td>${entry.email || '-'}</td>
        <td>${entry.phone || '-'}</td>
        <td>${entry.website || '-'}</td>
        <td>${entry.dob || '-'}</td>
        <td>${entry.contact_time || '-'}</td>
        <td>${entry.age || '-'}</td>
        <td>${entry.skill || '-'}</td>
        <td>${entry.gender || '-'}</td>
        <td>${Array.isArray(entry.interests) ? entry.interests.join(', ') : (entry.interests || '-')}</td>
        <td>${entry.country || '-'}</td>
        <td>${Array.isArray(entry.languages) ? entry.languages.join(', ') : (entry.languages || '-')}</td>
        <td>${entry.bio || '-'}</td>
        <td>
            <button class="edit-btn ${savedTheme}-button">Edit</button>
            <button class="delete-btn ${savedTheme}-button">Delete</button>
        </td>
    `;

    tableBody.appendChild(row);
}

// -------------------------
// Click handling (Delete, Edit, Save, Cancel)
// -------------------------
tableBody.addEventListener('click', function(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const row = btn.closest('tr');
    if (!row) return;

    // DELETE
    if (btn.classList.contains('delete-btn')) {
        const name = row.cells[0].innerText.trim();
        removeEntryByName(name);
        row.remove();
        return;
    }

    // EDIT
    if (btn.classList.contains('edit-btn')) {
        if (row.classList.contains('editing')) return;
        row.classList.add('editing');

        // Turn each cell (except Action) into input fields
        for (let i = 0; i < row.cells.length - 1; i++) {
            const cell = row.cells[i];
            const oldValue = cell.innerText;
            cell.setAttribute('data-old', oldValue);

            let inputType = "text";
            if (i === 4) inputType = "date";        // DOB
            else if (i === 5) inputType = "time";   // Contact Time
            else if (i === 6) inputType = "number"; // Age
            else if (i === 7) inputType = "number"; // Skill

            cell.innerHTML = `<input type="${inputType}" value="${oldValue}" style="width:95%">`;
        }

        // Swap buttons
        row.cells[row.cells.length - 1].innerHTML = `
            <button class="save-btn ${savedTheme}-button">Save</button>
            <button class="cancel-btn ${savedTheme}-button">Cancel</button>
        `;
        return;
    }

    // SAVE
    if (btn.classList.contains('save-btn')) {
        const updatedEntry = {};
        const headers = ["fullname","email","phone","website","dob","contact_time","age","skill","gender","interests","country","languages","bio"];

        for (let i = 0; i < row.cells.length - 1; i++) {
            const input = row.cells[i].querySelector('input');
            const newValue = input ? input.value : row.cells[i].innerText;
            row.cells[i].innerText = newValue;
            updatedEntry[headers[i]] = newValue;
        }

        // Save new data to localStorage
        let entries = JSON.parse(localStorage.getItem('entries')) || [];
        entries = entries.filter(e => e.fullname !== row.cells[0].getAttribute('data-old'));
        entries.push(updatedEntry);
        localStorage.setItem('entries', JSON.stringify(entries));

        // Restore buttons
        row.cells[row.cells.length - 1].innerHTML = `
            <button class="edit-btn ${savedTheme}-button">Edit</button>
            <button class="delete-btn ${savedTheme}-button">Delete</button>
        `;
        row.classList.remove('editing');
        return;
    }

    // CANCEL
    if (btn.classList.contains('cancel-btn')) {
        for (let i = 0; i < row.cells.length - 1; i++) {
            const oldValue = row.cells[i].getAttribute('data-old');
            row.cells[i].innerText = oldValue;
        }
        row.cells[row.cells.length - 1].innerHTML = `
            <button class="edit-btn ${savedTheme}-button">Edit</button>
            <button class="delete-btn ${savedTheme}-button">Delete</button>
        `;
        row.classList.remove('editing');
        return;
    }
});

// -------------------------
// Remove entry from localStorage
// -------------------------
function removeEntryByName(name) {
    let entries = JSON.parse(localStorage.getItem('entries')) || [];
    entries = entries.filter(e => e.fullname !== name);
    localStorage.setItem('entries', JSON.stringify(entries));
}

// -------------------------
// Theme Switching Function
// -------------------------
function changeTheme(color) {
    localStorage.setItem('savedTheme', color);
    savedTheme = localStorage.getItem('savedTheme');

    document.body.className = color;

    if (color === 'darker') {
        document.getElementById('title').classList.add('darker-title');
    } else {
        document.getElementById('title').classList.remove('darker-title');
    }

    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.className = `${color}-input`;
    });

    document.querySelectorAll('button').forEach(button => {
        button.classList.remove('standard-button','light-button','darker-button');
        button.classList.add(`${color}-button`);
    });
}
