import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const collectionsSlice = createSlice({
  name: 'collections',
  initialState,
  reducers: {
    updateCollection: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { updateCollection } = collectionsSlice.actions;
export default collectionsSlice.reducer;