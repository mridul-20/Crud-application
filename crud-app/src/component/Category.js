import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';
import loader from '../assets/grey-9026.gif'


const Category = () => {

  const [categoryList , setcategoryList] = useState([]);
  const [isLoading , setIsLoading] = useState(false);
  const [hasError , setHasError] = useState(false);
  const [error, setError] = useState('');
  let navigate = useNavigate();

  const detailRoute = (id) => {
    navigate('/detail/' + id);
  }

  const editRoute = (id) => {
    navigate('/edit/' + id);
  }

  const deleteData = (id , imageLink) => {
  if(window.confirm('are you sure?')){
    axios.delete('http://localhost:3000/category?'+'id='+id+'&imageUrl='+imageLink)
    .then(res=>{
      console.log(res);
      window.alert('data deleted');
      getData();  
    })
    .catch(err=>{
      console.log(err);
    })
  }
  }
  const getData = ()=>{
    axios.get('http://localhost:3000/category')
    .then(res=>{
      setHasError(false);
      setIsLoading(false);
      console.log(res.data.category);
      setcategoryList(res.data.category);
    })
    .catch(err=>{
      setIsLoading(false);
      console.log(err.response.data.message);
      setHasError(true);
      setError(err.response.data.message);
    })
  }

  useEffect(()=>{
    setIsLoading(true);
    getData();
  },[]);

  return (
    <>
    { isLoading && <div>
    <img style={{width: '100px'}} src={loader}/>  
    </div>}  
    { !isLoading && !hasError && <div>
    <h1>Category List</h1>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Image</th>
        </tr>
      </thead>
      <tbody>
       {categoryList?.map(data =><Row key = {data._id} detailReq = {detailRoute} editReq = {editRoute} deleteReq = {deleteData} detail = {data}/>)}
      </tbody>
    </table>
    </div>}
      
    {hasError && <div>
      <p style={{color : 'red'}}>Error :- {error}</p>
    </div>}
    </>
  )
}
const Row = (props)=>{
  return(
    <tr>
    <td>{props.detail.name}</td>
    <td><img style={{width : '150px'}} src = {props.detail.photo}/></td>
    <td><button onClick={() =>{props.detailReq(props.detail._id)}}>Detail</button></td>
    <td><button onClick={() =>{props.editReq(props.detail._id)}}>Edit</button></td>
    <td><button onClick={() =>{props.deleteReq(props.detail._id , props.detail.photo)}}>Delete</button></td>
    </tr>
  )
}

export default Category