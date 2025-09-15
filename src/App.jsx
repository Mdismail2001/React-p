import React, { Suspense } from 'react';
import Use from './Use';
import Frind from './Frind';


const fetchUsers = fetch('https://jsonplaceholder.typicode.com/photos')
                  .then(res => res.json())


const fetchFriend = fetch('https://jsonplaceholder.typicode.com/photos')
                    .then(res => res.json())

const App = () => {
  return (
    <>
      <Suspense fallback={<h2>Loading....</h2>}>
        <Use fetchData = {fetchUsers}></Use>
      </Suspense>

      <Suspense fallback={<h1>Loading....</h1>}>
        <Frind friend ={fetchFriend}></Frind>
        </Suspense>
      
     
    </>
  );
};

export default App;