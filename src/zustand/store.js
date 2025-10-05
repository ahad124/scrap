/* eslint-disable eol-last */
import {create} from 'zustand';

export const useCounterstate = create(set => ({
  counter: 1,
  increament: () => set(state => ({counter: state.counter + 1})),
  decreament: () => set(state => ({counter: state.counter - 1})),
}));
