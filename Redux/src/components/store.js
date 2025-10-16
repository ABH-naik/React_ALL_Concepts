// store.js
import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/Counters/counterSlice'

const store = configureStore({
  reducer:{
    counter:counterReducer
},
})

export default store
