import {createSlice} from "@reduxjs/toolkit"

const initialState={
    loading:false,
    error:null,
    order:null,
    orders:[]
}

const orderSlice=createSlice({
    name:"order",
    initialState,
    reducers:{
        clearErrors:(state)=>{
            state.error=null
        },
        //create order
        createOrderRequest:(state)=>{
            state.loading=true
        },
        createOrderSuccess:(state,action)=>{
            state.loading=false;
            state.order=action.payload
        },
        createOrderFail:(state,action)=>{
            state.loading=false;
            state.error=action.payload
        },
        //payment
       paymentRequest:(state)=>{
            state.loading=true
        },
        paymentSuccess:(state)=>{
            state.loading=false
        },
        paymentFail:(state,action)=>{
            state.loading=false;
            state.error=action.payload
        },
//myorders
         myOrderRequest:(state)=>{
            state.loading=true
        },
        myOrderSuccess:(state,action)=>{
            state.loading=false;
            state.orders=action.payload
        },
        myOrderFail:(state,action)=>{
            state.loading=false;
            state.error=action.payload
        },
     //order details
    OrderDeatailsRequest:(state)=>{
            state.loading=true
        },
        OrderDetailsSuccess:(state,action)=>{
            state.loading=false;
            state.order=action.payload
        },
        OrderDetailsFail:(state,action)=>{
            state.loading=false;
            state.error=action.payload
        },


    }
})


export const{
    clearErrors,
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
}=orderSlice.actions;

export default orderSlice.reducer