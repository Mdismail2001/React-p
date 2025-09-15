import React, { use } from 'react';
const Frind = ({friend}) => {

const friendData= use(friend)
console.log(friendData)
    return (
        <div>
            <h1>Discuss About Suspense </h1>
            <h3>Friend List:{friendData.length}</h3>
        </div>
    );
};

export default Frind;

    // const userData = use(fetchData);
    // console.log(userData)
