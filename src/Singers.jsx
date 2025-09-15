import React from 'react';

const Singers = ({singer}) => {
    console.log(singer);
    return (
        <div>
            <h1>id: {singer.id}</h1>
            <h2>Name: {singer.name}</h2>
            <h3>Age: {singer.age}</h3>
            <h4>Type: {singer.type}</h4>
        </div>
    );
};

export default Singers;