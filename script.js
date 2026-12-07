const workers = [
    { firstName: 'John', lastName: 'Doe', age: 30, email: 'john.doe@example.com', salary: 50000 },
    { firstName: 'Jane', lastName: 'Smith', age: 25, email: 'jane.smith@example.com', salary: 45000 },
    { firstName: 'Bob', lastName: 'Johnson', age: 35, email: 'bob.johnson@example.com', salary: 60000 },
    { firstName: 'Alice', lastName: 'Williams', age: 28, email: 'alice.williams@example.com', salary: 40000 },
    { firstName: 'Charlie', lastName: 'Brown', age: 32, email: 'charlie.brown@example.com', salary: 42000 },
    { firstName: 'David', lastName: 'Davis', age: 29, email: 'david.davis@example.com', salary: 55000 },
    { firstName: 'Eva', lastName: 'Miller', age: 27, email: 'eva.miller@example.com', salary: 48000 },
    { firstName: 'Frank', lastName: 'Wilson', age: 31, email: 'frank.wilson@example.com', salary: 52000 },
    { firstName: 'Grace', lastName: 'Moore', age: 26, email: 'grace.moore@example.com', salary: 45000 }
];

const display = document.getElementById('display');
const firstNameFilter = document.getElementById('firstNameFilter');
const lastNameFilter = document.getElementById('lastNameFilter');
const employeeCount = document.getElementById('employeeCount');
const resultMessage = document.getElementById('resultMessage');
const clearFilters = document.getElementById('clearFilters');

// filter() returns only employees matching both entered name filters.
const filterWorkers = () => {
    const firstName = firstNameFilter.value.trim().toLowerCase();
    const lastName = lastNameFilter.value.trim().toLowerCase();

    return workers.filter((worker) => {
        const matchesFirstName = worker.firstName.toLowerCase().includes(firstName);
        const matchesLastName = worker.lastName.toLowerCase().includes(lastName);

        return matchesFirstName && matchesLastName;
    });
};

// forEach() creates and displays each employee row in the browser.
const displayWorkers = (employeeList) => {
    display.replaceChildren();

    if (employeeList.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 6;
        cell.className = 'empty-state';
        cell.textContent = 'No employees match your search.';
        row.appendChild(cell);
        display.appendChild(row);
    } else {
        employeeList.forEach((worker, index) => {
            const row = document.createElement('tr');
            const values = [
                index + 1,
                worker.firstName,
                worker.lastName,
                worker.email,
                worker.age,
                worker.salary.toLocaleString()
            ];

            values.forEach((value) => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            display.appendChild(row);
        });
    }

    // Show the result summary on the webpage instead of relying on console output.
    employeeCount.textContent = `${employeeList.length} of ${workers.length} employees`;
    resultMessage.textContent = employeeList.length === workers.length
        ? 'Showing all employees.'
        : `Showing ${employeeList.length} matching employee(s).`;
};

// Re-run the filter and refresh the browser table whenever either field changes.
const updateDisplay = () => {
    const filteredWorkers = filterWorkers();
    displayWorkers(filteredWorkers);
};

firstNameFilter.addEventListener('input', updateDisplay);
lastNameFilter.addEventListener('input', updateDisplay);

clearFilters.addEventListener('click', () => {
    firstNameFilter.value = '';
    lastNameFilter.value = '';
    updateDisplay();
});

// Display all employee records when the page first loads.
displayWorkers(workers);
