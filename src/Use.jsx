import React, { use } from 'react';

const Use = ({fetchData}) => {

    const userData = use(fetchData);
    console.log(userData)

    return (
        <div>
            <h1>Users:{userData.length}</h1>

        </div>
    );
};

export default Use;