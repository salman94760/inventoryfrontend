import {useState} from 'react';
import api from '../api/axios';
export const initialState = {
  data: [],
  recentItems: [],
  loading: false,
  totalItems:0,
  totalValue:0,
  lowStock:0,
};

export const reducer = (state,action) =>{
	switch(action.type) {
		case "SET_LOADING":
			return {...state,loading:true};

		case "SET_DATA":
			return {...state,data:action.payload, loading:false};

		case "DELETE_ITEM":
			const delItems = state.data.data;
      return {
        ...state,
        data: delItems.filter(item => item.id !== action.payload)
      };

		default:
    	return state;
	}
} 