import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({

    name : "auth" ,

    initialState : {
        user : null,
        loading : false,
        authChecking : true
    },

reducers  : {

    setUser : (state , action) =>{
        state.user = action.payload
    },

    setLoading : (state , action) => {
        state.loading = action.payload
    },

    setAuthChecking : (state , action) => {
        state.authChecking = action.payload
    }
}


})

export const {setUser , setAuthChecking , setLoading} = authSlice.actions
export default authSlice.reducer