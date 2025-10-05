/* eslint-disable eol-last */
import {createSlice} from '@reduxjs/toolkit';

export const counterslice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
  },
  reducers: {
    increament: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    },
    reset: state => {
      state.value = 0;
    },
  },
});
export const {increament, decrement, reset} = counterslice.actions;
export default counterslice.reducer;
