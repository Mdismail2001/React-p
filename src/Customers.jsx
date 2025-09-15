import React, { useEffect, useState } from 'react';
import './style.css';
import Customer from './Customer'; // ✅ Import the single-customer component

const Customers = () => {
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setCustomers(data));
    }, []);

    return (
        <div className='list'>
            <h3>Customers List: {customers.length}</h3>
            {
                customers.map(customer => <Customer data={customer}></Customer>)
            }

            {/* {customers.map(customer => (
                <Customer data={customer}/>
            ))} */}
        </div>
    );
};

export default Customers;
