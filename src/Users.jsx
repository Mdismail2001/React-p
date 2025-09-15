import React, { useEffect, useState } from 'react';

const Users = () => {
    const[users,setUsers]=useState([]);

    useEffect(() =>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => setUsers(data))
    },[])
    return (
        <div>
            <h3>Users List:{users.length}</h3>
        </div>
    );
};

export default Users;

// useState = for hold data
// useEffect = for dependency with array
// feach = for load the data
// setUsers = for loaded data to usestate