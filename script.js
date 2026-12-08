const workers = [
    { firstName: 'John', lastName: 'Doe', age: 30, email: 'john.doe@example.com', salary: 500000 },
    { firstName: 'Jane', lastName: 'Smith', age: 25, email: 'jane.smith@example.com', salary: 450000 },
    { firstName: 'Bob', lastName: 'Johnson', age: 35, email: 'bob.johnson@example.com', salary: 600000 },
    { firstName: 'Alice', lastName: 'Williams', age: 28, email: 'alice.williams@example.com', salary: 400000 },
    { firstName: 'Charlie', lastName: 'Brown', age: 32, email: 'charlie.brown@example.com', salary: 420000 },
    { firstName: 'David', lastName: 'Davis', age: 29, email: 'david.davis@example.com', salary: 550000 },
    { firstName: 'Eva', lastName: 'Miller', age: 27, email: 'eva.miller@example.com', salary: 480000 },
    { firstName: 'Frank', lastName: 'Wilson', age: 31, email: 'frank.wilson@example.com', salary: 520000 },
    { firstName: 'Grace', lastName: 'Moore', age: 26, email: 'grace.moore@example.com', salary: 450000 }
];

const display = document.getElementById('display');
const firstNameFilter = document.getElementById('firstNameFilter');
const lastNameFilter = document.getElementById('lastNameFilter');
const employeeCount = document.getElementById('employeeCount');
const resultMessage = document.getElementById('resultMessage');
const clearFilters = document.getElementById('clearFilters');
const sortAgeBtn = document.getElementById('sortAgeBtn');
const sortSalaryBtn = document.getElementById('sortSalaryBtn');

let sortBy = '';
let sortDirection = 1;
const lowSalaryBtn = document.getElementById('lowSalaryBtn');

// Calculate total salary using reduce()
const sumSalary = (employeeList) => {
    return employeeList.reduce((acc, worker) => worker.salary + acc, 0);
};

// Render workers and total salary to the browser
const displayWorker = (employeeList) => {
    display.innerHTML = '';

    if (employeeList.length === 0) {
        display.innerHTML = '<tr><td colspan="6" class="empty-state">No employees match your search.</td></tr>';
    } else {
        employeeList.forEach((element, index) => {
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

    const total = sumSalary(employeeList);
    employeeCount.innerHTML = `${employeeList.length} of ${workers.length} employees`;
    resultMessage.innerHTML = `Total Salary: ₦${total.toLocaleString()}`;
};

// Filter by first and last name
const filterWorker = () => {
    const firstName = firstNameFilter.value.toLowerCase();
    const lastName = lastNameFilter.value.toLowerCase();

    const filteredWorkers = workers.filter((element) => {
        return element.firstName.toLowerCase().includes(firstName) &&   
               element.lastName.toLowerCase().includes(lastName);
    });

    if (sortBy === 'age') {
        filteredWorkers.sort((a, b) => (a.age - b.age) * sortDirection);
    } else if (sortBy === 'salary') {
        filteredWorkers.sort((a, b) => (a.salary - b.salary) * sortDirection);
    }

    displayWorker(filteredWorkers);
};

// Filter workers with salary <= 450,000 and display in table
if (lowSalaryBtn) {
    lowSalaryBtn.onclick = () => {
        const lessThanOther = workers.filter((element) => element.salary <= 450000);
        displayWorker(lessThanOther);
    };
}

firstNameFilter.onkeyup = filterWorker;
lastNameFilter.onkeyup = filterWorker;

// Sort employees by age. Click again to reverse the order.
sortAgeBtn.onclick = () => {
    if (sortBy === 'age') {
        sortDirection = sortDirection * -1;
    } else {
        sortBy = 'age';
        sortDirection = 1;
    }

    filterWorker();
};

// Sort employees by salary. Click again to reverse the order.
sortSalaryBtn.onclick = () => {
    if (sortBy === 'salary') {
        sortDirection = sortDirection * -1;
    } else {
        sortBy = 'salary';
        sortDirection = 1;
    }

    filterWorker();
};

clearFilters.onclick = () => {
    firstNameFilter.value = '';
    lastNameFilter.value = '';
    sortBy = '';
    sortDirection = 1;
    displayWorker(workers);
};

displayWorker(workers);

/* const workers = [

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

];

const display = document.getElementById('display');
const firstNameFilter = document.getElementById('firstNameFilter');
const lastNameFilter = document.getElementById('lastNameFilter');
const employeeCount = document.getElementById('employeeCount');
const resultMessage = document.getElementById('resultMessage');
const clearFilters = document.getElementById('clearFilters');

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
employeeCount.innerHTML = `${employeeList.length} of ${workers.length} employees`;

if (employeeList.length === workers.length) {
    resultMessage.innerHTML = 'Showing all employees.';
    } else {
        resultMessage.innerHTML = `Showing ${employeeList.length} matching employee(s).`;
        }
        };
        

const filterWorker = () => {
    const firstName = firstNameFilter.value.toLowerCase();
    const lastName = lastNameFilter.value.toLowerCase();

    const filteredWorkers = workers.filter((element) => {
        return element.firstName.toLowerCase().includes(firstName) &&
            element.lastName.toLowerCase().includes(lastName);
    });

    displayWorker(filteredWorkers);
};

firstNameFilter.onkeyup = filterWorker;
lastNameFilter.onkeyup = filterWorker;

clearFilters.onclick = () => {
    firstNameFilter.value = '';
    lastNameFilter.value = '';
    displayWorker(workers);
};

displayWorker(workers);
*/ 