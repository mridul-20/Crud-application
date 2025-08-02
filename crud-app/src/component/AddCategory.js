import React, { useState } from 'react'
import axios from 'axios';
import logo from '../assets/logo.svg'
import loader from '../assets/grey-9026.gif'
import { useNavigate } from 'react-router-dom';

const AddCategory = () => {

  const [category , setCategory] = useState('');
  const [selectedFile , setSelectedFile] = useState(null);
  const [imageUrl , setImageUrl] = useState(logo);
  const [isLoading , setIsLoading] = useState(false);
  const [hasError , setHasError] = useState(false);
  const [error, setError] = useState('');

  let navigate = useNavigate();

  const fileHandler =(e)=>{
    setSelectedFile(e.target.files[0]);
    setImageUrl(URL.createObjectURL(e.target.files[0]));
  }

  const submitHandler =(event)=>{
    
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData();
    formData.append('name', category);
    formData.append('photo', selectedFile);  

    axios.post('http://localhost:3000/category',formData)
    .then(res=>{
      console.log(res);
      setIsLoading(false);
      navigate('/category');
    })
    .catch(err=>{
      console.log(err.message);
      setIsLoading(false);
      setHasError(true);
      setError(err.message);
    })
  }
  return (
    <>
    { isLoading && <div>
    <img style={{width: '100px'}} src={loader}/>  
    </div>}  
    { !isLoading &&  <div>
    <h1>Add new Category</h1>
    <form onSubmit={submitHandler}>
      <input onChange={(e) =>{setCategory(e.target.value)}} type = "text"/>
      <input onChange={(e) =>{fileHandler(e)}} type = "file"/>
      <button type="submit">Submit</button>
      <br/>
      <img style={{width:'150px'}} src={imageUrl}/>
    </form>
    </div>}

    {hasError && <div>
      <p style={{color : 'red'}}>Error :- {error}</p>
    </div>}
    </>
  )
}

export default AddCategory