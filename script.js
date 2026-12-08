const workers = [
<<<<<<< HEAD
    {
        firstName: 'John', 
        lastName: 'Doe', 
        age: 30, 
        email: 'john.doe@example.com', 
        age: 30, 
        salary: 500000
    },
    {
        firstName: 'Jane', 
        lastName: 'Smith', 
        age: 25, 
        email: 'jane.smith@example.com', 
        age: 25, 
        salary: 450000
    },
    {
        firstName: 'Bob', 
        lastName: 'Johnson', 
        age: 35, 
        email: 'bob.johnson@example.com', 
        age: 35, 
        salary: 600000
    },
    {
        firstName: 'Alice', 
        lastName: 'Williams', 
        age: 28, 
        email: 'alice.williams@example.com', 
        age: 28, 
        salary: 400000
    },
    {
        firstName: 'Charlie', 
        lastName: 'Brown', 
        age: 32, 
        email: 'charlie.brown@example.com', 
        age: 32, 
        salary: 420000
    },
    {
        firstName: 'David', 
        lastName: 'Davis', 
        age: 29, 
        email: 'david.davis@example.com', 
        age: 29, 
        salary: 550000
    },
    {
        firstName: 'Eva',
        lastName: 'Miller',
        age: 27,
        email: 'eva.miller@example.com', 
        age: 27, 
        salary: 480000
    },
    {
        firstName: 'Frank',
        lastName: 'Wilson',
        age: 31,
        email: 'frank.wilson@example.com',
        age: 31,
        salary: 520000
    },
    {
        firstName: 'Grace',
        lastName: 'Moore',
        age: 26,
        email: 'grace.moore@example.com',
        age: 26,
        salary: 450000
    }
=======
    { firstName: 'John', lastName: 'Doe', age: 30, email: 'john.doe@example.com', salary: 50000 },
    { firstName: 'Jane', lastName: 'Smith', age: 25, email: 'jane.smith@example.com', salary: 45000 },
    { firstName: 'Bob', lastName: 'Johnson', age: 35, email: 'bob.johnson@example.com', salary: 60000 },
    { firstName: 'Alice', lastName: 'Williams', age: 28, email: 'alice.williams@example.com', salary: 40000 },
    { firstName: 'Charlie', lastName: 'Brown', age: 32, email: 'charlie.brown@example.com', salary: 42000 },
    { firstName: 'David', lastName: 'Davis', age: 29, email: 'david.davis@example.com', salary: 55000 },
    { firstName: 'Eva', lastName: 'Miller', age: 27, email: 'eva.miller@example.com', salary: 48000 },
    { firstName: 'Frank', lastName: 'Wilson', age: 31, email: 'frank.wilson@example.com', salary: 52000 },
    { firstName: 'Grace', lastName: 'Moore', age: 26, email: 'grace.moore@example.com', salary: 45000 }
>>>>>>> 44cc1d0528f3843229eafc649e11626732d9e0dd
];

const display = document.getElementById('display');
const firstNameFilter = document.getElementById('firstNameFilter');
const lastNameFilter = document.getElementById('lastNameFilter');
const employeeCount = document.getElementById('employeeCount');
const resultMessage = document.getElementById('resultMessage');
const clearFilters = document.getElementById('clearFilters');

// This function displays the employees in the table.
const displayWorker = (employeeList) => {
    display.innerHTML = '';

    if (employeeList.length === 0) {
        display.innerHTML = '<tr><td colspan="6" class="empty-state">No employees match your search.</td></tr>';
    } else {
        employeeList.map((element, index) => {
            display.innerHTML += `
                <tr>
                    <th>${index + 1}</th>
                    <td>${element.firstName}</td>
                    <td>${element.lastName}</td>
                    <td>${element.email}</td>
                    <td>${element.age}</td>
                    <td>${element.salary.toLocaleString()}</td>
                </tr>
            `;
        });
    }

<<<<<<< HEAD
const filterWorker=()=>{
    const lessThanOther= workers.filter((element,salary)=>{
        return element.salary <= 450000
    })
    console.log(lessThanOther);
    
}

filterWorker()

const sumSalary =() => {
   const total = workers.reduce((a , x)=>{ return x.salary + a },0)
   console.log(total);
}
sumSalary()
displayWorker();
=======
    employeeCount.innerHTML = `${employeeList.length} of ${workers.length} employees`;

    if (employeeList.length === workers.length) {
        resultMessage.innerHTML = 'Showing all employees.';
    } else {
        resultMessage.innerHTML = `Showing ${employeeList.length} matching employee(s).`;
    }
};

// This function filters employees by first name and last name.
const filterWorker = () => {
    const firstName = firstNameFilter.value.toLowerCase();
    const lastName = lastNameFilter.value.toLowerCase();

    const filteredWorkers = workers.filter((element) => {
        return element.firstName.toLowerCase().includes(firstName) &&
            element.lastName.toLowerCase().includes(lastName);
    });

    displayWorker(filteredWorkers);
};

// Run the filter when someone types in either input field.
firstNameFilter.onkeyup = filterWorker;
lastNameFilter.onkeyup = filterWorker;

// Clear both input fields and show all employees again.
clearFilters.onclick = () => {
    firstNameFilter.value = '';
    lastNameFilter.value = '';
    displayWorker(workers);
};

// Display all employees when the page loads.
displayWorker(workers);
>>>>>>> 44cc1d0528f3843229eafc649e11626732d9e0dd
