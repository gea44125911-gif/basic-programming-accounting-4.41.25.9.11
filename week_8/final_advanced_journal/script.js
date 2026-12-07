document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('journalForm');
    const saveBtn = document.getElementById('saveBtn');
    const journalBody = document.getElementById('journalBody');

    const dateInput = document.getElementById('date');
    const refNoInput = document.getElementById('refNo');
    const descriptionInput = document.getElementById('description');
    const accountSelect = document.getElementById('account');
    const debitInput = document.getElementById('debit');
    const creditInput = document.getElementById('credit');

    const dateError = document.getElementById('dateError');
    const refNoError = document.getElementById('refNoError');
    const descriptionError = document.getElementById('descriptionError');
    const accountError = document.getElementById('accountError');
    const debitError = document.getElementById('debitError');
    const creditError = document.getElementById('creditError');

    // ---------- Helpers ----------
    function showError(element, message, errorSpan) {
        errorSpan.textContent = message;
        element.classList.add('invalid');
    }
    function clearError(element, errorSpan) {
        errorSpan.textContent = '';
        element.classList.remove('invalid');
    }
    function getTodayString() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    // ---------- Fetch account data (on page load) ----------
    fetch('account_data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load account data: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            data.forEach(account => {
                const option = document.createElement('option');
                option.value = account.code;
                option.textContent = `${account.code} - ${account.name}`;
                accountSelect.appendChild(option);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            accountError.textContent = error.message;
        });

    // ---------- Validation functions ----------
    function validateDate() {
        const value = dateInput.value;
        if (value === '') {
            showError(dateInput, 'Date is required.', dateError);
            return false;
        }
        if (value > getTodayString()) {
            showError(dateInput, 'Date cannot be later than today.', dateError);
            return false;
        }
        clearError(dateInput, dateError);
        return true;
    }
    function validateRefNo() {
        if (refNoInput.value.trim() === '') {
            showError(refNoInput, 'Ref. No. is required.', refNoError);
            return false;
        }
        clearError(refNoInput, refNoError);
        return true;
    }
    function validateDescription() {
        if (descriptionInput.value.trim() === '') {
            showError(descriptionInput, 'Description is required.', descriptionError);
            return false;
        }
        clearError(descriptionInput, descriptionError);
        return true;
    }
    function validateAccount() {
        if (accountSelect.value === '') {
            showError(accountSelect, 'Please select an account.', accountError);
            return false;
        }
        clearError(accountSelect, accountError);
        return true;
    }
    function validateDebitCredit() {
        const debitVal = debitInput.value.trim();
        const creditVal = creditInput.value.trim();
        let valid = true;
        clearError(debitInput, debitError);
        clearError(creditInput, creditError);

        if (debitVal === '' && creditVal === '') {
            showError(debitInput, 'Fill either Debit or Credit.', debitError);
            showError(creditInput, 'Fill either Debit or Credit.', creditError);
            return false;
        }
        if (debitVal !== '' && creditVal !== '') {
            showError(debitInput, 'Debit and Credit cannot both be filled.', debitError);
            showError(creditInput, 'Debit and Credit cannot both be filled.', creditError);
            return false;
        }
        if (debitVal !== '') {
            const n = parseFloat(debitVal);
            if (isNaN(n) || n <= 0) {
                showError(debitInput, 'Debit must be a positive number (> 0).', debitError);
                valid = false;
            }
        }
        if (creditVal !== '') {
            const n = parseFloat(creditVal);
            if (isNaN(n) || n <= 0) {
                showError(creditInput, 'Credit must be a positive number (> 0).', creditError);
                valid = false;
            }
        }
        return valid;
    }
    function validateAll() {
        // Run all (no short-circuit) so every error message appears
        const results = [
            validateDate(),
            validateRefNo(),
            validateDescription(),
            validateAccount(),
            validateDebitCredit()
        ];
        return results.every(r => r === true);
    }

    // ---------- Auto-clear Debit/Credit ----------
    debitInput.addEventListener('input', function() {
        if (debitInput.value !== '') {
            creditInput.value = '';
        }
        validateDebitCredit();
    });
    creditInput.addEventListener('input', function() {
        if (creditInput.value !== '') {
            debitInput.value = '';
        }
        validateDebitCredit();
    });

    // ---------- Real-time feedback ----------
    dateInput.addEventListener('input', validateDate);
    refNoInput.addEventListener('input', validateRefNo);
    descriptionInput.addEventListener('input', validateDescription);
    accountSelect.addEventListener('change', validateAccount);

    // ---------- Add transaction to table ----------
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (!validateAll()) {
            return;
        }

        const row = document.createElement('tr');
        const accountText = accountSelect.options[accountSelect.selectedIndex].textContent;
        const debitVal = debitInput.value.trim();
        const creditVal = creditInput.value.trim();

        const cells = [
            dateInput.value,
            refNoInput.value.trim(),
            descriptionInput.value.trim(),
            accountText,
            debitVal !== '' ? parseFloat(debitVal).toLocaleString('id-ID') : '',
            creditVal !== '' ? parseFloat(creditVal).toLocaleString('id-ID') : ''
        ];
        cells.forEach((text, index) => {
            const td = document.createElement('td');
            td.textContent = text;
            if (index >= 4) td.className = 'num';
            row.appendChild(td);
        });
        journalBody.appendChild(row);

        form.reset();
        [dateInput, refNoInput, descriptionInput, accountSelect, debitInput, creditInput]
            .forEach(el => el.classList.remove('invalid'));
        [dateError, refNoError, descriptionError, accountError, debitError, creditError]
            .forEach(span => span.textContent = '');
    });

    // ---------- Save Journal (Dummy) ----------
    saveBtn.addEventListener('click', function() {
        if (validateAll()) {
            alert('Journal successfully saved!');
        }
    });
});