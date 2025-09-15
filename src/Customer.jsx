import React from 'react';

const Customer = ({ data }) => {
    console.log(data);
    let {city, suite} = data.address;
    return (
        <div className='customer'>
            <p>Id: {data.id}</p>
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Address: {city}</p>
            {/* <p>Company: {data.company}</p> */}
            {/* <p>Username: {data.username}</p> */}
            {/* <p>website: {data.website}</p> */}
            {/* <p>Phone: {data.phone}</p> */}
        </div>
    );
};

export default Customer;
