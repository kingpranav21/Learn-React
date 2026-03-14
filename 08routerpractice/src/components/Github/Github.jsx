import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom';

function Github() {
    // const [data, setData] = useState([]);
    // useEffect(() => {
    //     fetch('https://api.github.com/users/Kingpranav21')
    //         .then(response => response.json())
    //         .then(data => {
    //             console.log(data);
    //             setData(data);
    //     })
    // }, [])
    const data = useLoaderData();
  return (
    <div>
      <h1>UserName : {data.name}</h1>
      <h2>Email : {data.repos_url}</h2>
      <h1>Followers : {data.following}</h1>
      <img src={data.avatar_url} />
    </div>
  );
}

export default Github
