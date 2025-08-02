import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import loader from '../assets/grey-9026.gif'

const Detail = () => {
    const [category , setCategory] = useState({});
  const [isLoading , setIsLoading] = useState(false);
  const [hasError , setHasError] = useState(false);
  const [error, setError] = useState('');

    let params = useParams();
    console.log(params.id);
    useEffect(()=>{
        setIsLoading(true);
        axios.get('http://localhost:3000/category/'+params.id)
        .then(res=>{
            setIsLoading(false);
            setHasError(false);
            console.log(res.data.category);
            setCategory(res.data.category);
            
        })
        .catch(err=>{
            console.log(err);
            setIsLoading(false);
            setHasError(true);
            setError(err.response.data.message);
        })
    },[])
  return (
    <>
    { isLoading && <div>
        <img style={{width: '100px'}} src={loader}/>  
        </div>}  
        { !isLoading  && !hasError && <div>
        <img style={{width:'250px',height:'200px'}} src = {category.photo}/>
        <h1>{category.name}</h1>
    </div>}
    {hasError && <div>
      <p style={{color : 'red'}}>Error :- {error}</p>
    </div>}
    </>
  )
}

export default Detail