// Wait until the HTML is fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // 1. Get references to form elements
    const dateInput = document.getElementById('trxDate');
    const refInput = document.getElementById('refNo');
    const descInput = document.getElementById('description');
    const accountInput = document.getElementById('account');
    const debitInput = document.getElementById('debit');
    const creditInput = document.getElementById('credit');
    const addRowBtn = document.getElementById('addRowBtn');
    const saveJournalBtn = document.getElementById('saveJournalBtn');
    const transactionBody = document.getElementById('transactionBody');

    // 2. Optional: when Debit is filled, clear Credit (and vice versa)
    debitInput.addEventListener('input', function () {
        if (debitInput.value !== '') {
            creditInput.value = '';
        }
    });

    creditInput.addEventListener('input', function () {
        if (creditInput.value !== '') {
            debitInput.value = '';
        }
    });

    // 3. Function to add a transaction row
    function addTransactionRow() {
        const date = dateInput.value;
        const refNo = refInput.value.trim();
        const description = descInput.value.trim();
        const account = accountInput.value;
        const debit = debitInput.value.trim();
        const credit = creditInput.value.trim();

        // Validation: required fields
        if (date === '' || refNo === '' || description === '' || account === '') {
            alert('Please fill in Date, Ref. No., Description, and Account!');
            return;
        }

        // Validation: either Debit or Credit must be filled (not both empty, not both filled)
        if (debit === '' && credit === '') {
            alert('Please fill in either Debit or Credit!');
            return;
        }
        if (debit !== '' && credit !== '') {
            alert('Debit and Credit cannot both be filled!');
            return;
        }

        // Create new row and cells
        const newRow = document.createElement('tr');

        const values = [date, refNo, description, account, debit, credit];
        values.forEach(function (value) {
            const cell = document.createElement('td');
            cell.textContent = value;
            newRow.appendChild(cell);
        });

        // Action column with Delete button
        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', function () {
            // The button is inside <td>, so remove the <tr> (parent of the parent)
            this.parentNode.parentNode.remove();
        });
        actionCell.appendChild(deleteBtn);
        newRow.appendChild(actionCell);

        // Append the row to tbody
        transactionBody.appendChild(newRow);

        // Clear all form inputs
        dateInput.value = '';
        refInput.value = '';
        descInput.value = '';
        accountInput.value = '';
        debitInput.value = '';
        creditInput.value = '';
    }

    // 4. Function for dummy save
    function saveJournal() {
        alert('Journal successfully saved! (Data is not persistent)');
        transactionBody.innerHTML = '';
    }

    // 5. Attach event listeners
    addRowBtn.addEventListener('click', addTransactionRow);
    saveJournalBtn.addEventListener('click', saveJournal);
});