const workers = [
    {
        firstName: 'John', 
        lastName: 'Doe', 
        age: 30, 
        email: 'john.doe@example.com', 
        age: 30, 
        salary: 50000
    },
    {
        firstName: 'Jane', 
        lastName: 'Smith', 
        age: 25, 
        email: 'jane.smith@example.com', 
        age: 25, 
        salary: 45000
    },
    {
        firstName: 'Bob', 
        lastName: 'Johnson', 
        age: 35, 
        email: 'bob.johnson@example.com', 
        age: 35, 
        salary: 60000
    },
    {
        firstName: 'Alice', 
        lastName: 'Williams', 
        age: 28, 
        email: 'alice.williams@example.com', 
        age: 28, 
        salary: 40000
    },
    {
        firstName: 'Charlie', 
        lastName: 'Brown', 
        age: 32, 
        email: 'charlie.brown@example.com', 
        age: 32, 
        salary: 42000
    },
    {
        firstName: 'David', 
        lastName: 'Davis', 
        age: 29, 
        email: 'david.davis@example.com', 
        age: 29, 
        salary: 55000
    },
    {
        firstName: 'Eva',
        lastName: 'Miller',
        age: 27,
        email: 'eva.miller@example.com', 
        age: 27, 
        salary: 48000
    },
    {
        firstName: 'Frank',
        lastName: 'Wilson',
        age: 31,
        email: 'frank.wilson@example.com',
        age: 31,
        salary: 52000
    },
    {
        firstName: 'Grace',
        lastName: 'Moore',
        age: 26,
        email: 'grace.moore@example.com',
        age: 26,
        salary: 45000
    }
];



/* const displayWorker = () => {
    for (let i = 0; i < workers.length; i++) {
        const element = workers[i];
        display.innerHTML += `<tr>
                <th>${i + 1}</th>
                <td>${element.firstName}</td>
                <td>${element.lastName}</td>
                <td>${element.email}</td>
                <td>${element.age}</td>
                <td>${element.salary}</td>
            </tr>`
    }
} */

    const displayWorker = () => {
        workers.map((element, index) => {
            display.innerHTML += `<tr style="background-color: slategray; color: white; padding: 10px;">
                <th style="background-color: darkslateblue; color: white; padding: 10px;">${index + 1}</th>
                <td style="padding: 10px;">${element.firstName}</td>
                <td style="padding: 10px;">${element.lastName}</td>
                <td style="padding: 10px;">${element.email}</td>
                <td style="padding: 10px;">${element.age}</td>
                <td style="padding: 10px;">${element.salary}</td>
            </tr>`
        });
    };

const filterWorker=()=>{
    const lessThanOther= workers.filter((element,index)=>{
        return element <= 450000
    })
    console.log(lessThanOther);
    
}

filterWorker()



displayWorker();