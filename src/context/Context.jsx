import { createContext, useReducer,useState } from "react";
import {reducer,initialState} from './Reducer';
import {useNavigate} from 'react-router-dom';
import api from '../api/axios';
import {toast} from 'react-toastify';
import StatusMessage from '../components/StatusMessage';
import SearchFilter from '../components/searchFilter';
import Loading from '../components/Loading';

import {downloadPDF} from '../utils/ExportPdf';
import {downloadExcel} from '../utils/ExportExcel';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const staticImage = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg';
  const url = 'http://localhost:2002';
  const navigate = useNavigate();
	const [state,dispatch] = useReducer(reducer,initialState);
  const [loader,setLoader] = useState(false);

  // register user
  const registerUser = async (data) =>{
    const {name,email,password,type} = data;
    const userData = {
      name:name,
      email:email,
      password:password,
      type:type
    }
    try{
      const res = await api.post('/register',userData);
      if(res.status == 200){
        return {
          success: true,
          data: res.data};
      }

    }catch(err){
      toast.error(err.response?.data?.error || "Something went wrong");
      return {success: false};
    }
    
  }

  const login = async (data) => {
    try{
      const result = await api.post('/login',data);
      if(result.data.data?.status == 200){
        setLoader(false);
        return {
          success: true,
          data: result.data.data
        }
      }

    }catch(err){
      setLoader(false);
      toast.error(err.response?.data?.error || "Something went wrong");
      return {success: false}; 
    }
  }

  const updateMaterial = (id,data) => {
    api.put(`/update-material/${id}`,data).then(res =>{
      navigate('/dashboard/items');
    }).catch(err =>console.log(err));
  }

  const addMaterial = (data) =>{
    api.post("/add-material",data).then(res =>{
      navigate('/dashboard/items');
    }).catch(err => console.log(err));
  }

  const getDashboardData = async () =>{
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await api.get("/dashboard");
      dispatch({type:'SET_DATA',payload:res.data.data});
    } catch (err) {
      console.log(err);
    }
  }

  const fetchItems = (page,data={}) =>{
		dispatch({ type: "SET_LOADING" });
		api.get("/material",{ params: {
      page,
      ...data
    }}).then(res => {
			dispatch({type:'SET_DATA',payload:res.data.data})
		}).catch(err => console.log(err));
	}

  const fetchSingleItem = (id) => {
    api.get("/material-detail",{params:{
      id
    }}).then(res => {
      dispatch({type:'SET_DATA',payload:res.data.data}) 
    }).catch(err => console.log(err));
  }

	const deleteMaterial = async (id) => {
    try {
      const res = await api.delete(`/delete-material/${id}`);
      if (res.status === 200) {
        dispatch({type:'SET_DATA',payload:res.data.data});
        toast.success(StatusMessage.materialdel)
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "Something went wrong");
    }
  };



//   const searchItem = (e) => {
//     const searchtext = e.target.value.toLowerCase();
//     if(searchtext == ""){
//       setdata(data1);
//     }else{
//       const updateddata = data.filter(items =>items.name.toLowerCase().includes(searchtext));
//       setdata(updateddata);
//     }
//   }

// const searchUnit = (e) =>{
//   const unit = e.target.value;
//   const updateddata = data.filter(items => items.unit === unit);
//   setdata(updateddata);
// }




	return (
		<AppContext.Provider value={{registerUser,login,getDashboardData,state,dispatch,fetchItems,fetchSingleItem,addMaterial,updateMaterial,deleteMaterial,staticImage,url,StatusMessage,toast,downloadPDF,downloadExcel,SearchFilter,Loading,loader,setLoader}}>
    		{children}
  		</AppContext.Provider>
	);
};