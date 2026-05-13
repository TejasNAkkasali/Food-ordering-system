import api from "../../utils/api"

import {
    
        createOrderRequest,
        createOrderSuccess,
        createOrderFail,
        paymentRequest,
        paymentSuccess,
        paymentFail,
        myOrderRequest,
        myOrderSuccess,
        myOrderFail,
        OrderDeatailsRequest,
        OrderDetailsSuccess,
        OrderDetailsFail
} from "../slices/OrderSlice"

//create order
export const createOrder=(session_id)=>async(dispatch)=>{
    try{
        dispatch(createOrderRequest());

        const{data}=await api.post("/v1/eats/orders/new",{session_id},
            {
            headers:{
                "Content-Type":"application/json"
            }
        }
    )

    dispatch(createOrderSuccess(data))
    }catch(error){
        dispatch(createOrderFail(error.response?.data?.message))
    }
}
//payment

export const payment=(items,restaurant)=>async(dispatch)=>{
    try{
        dispatch(paymentRequest());

        const{data}=await api.post("/v1/payment/process",{items,restaurant},
            {
            headers:{
                "Content-Type":"application/json"
            }
        }
    )
    if(data.url){
        window.location.assign(data.url)

    }
    
    dispatch(paymentSuccess())
    }catch(error){
        dispatch(paymentFail(error.response?.data?.message))
    }
}

//myorder


export const myOrder=()=>async(dispatch)=>{
    try{
        dispatch(myOrderRequest());
        const{data}=await api.get("/v1/eats/orders")
    
        dispatch(myOrderSuccess(data.orders))

   
    }catch(error){
        dispatch(myOrderFail(error.response?.data?.message))
    }
}


//orderdetails


export const getOrderDetails=(id)=>async(dispatch)=>{
    try{
        dispatch(OrderDeatailsRequest());

        const{data}=await api.get(`/v1/eats/orders/${id}`)
            dispatch(OrderDetailsSuccess(data.order))
    
}catch(error){
        dispatch(OrderDetailsFail(error.response?.data?.message))
    }
}