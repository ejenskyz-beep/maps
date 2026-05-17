import { createSlice } from '@reduxjs/toolkit';
import { saveFavouritePlace } from './placesThunk';

const initialState = {
  selectedPlace: null,
  searchHistory: [],
  favourites: [],
  loading: false,
  error: null,
};

const placesSlice = createSlice({
  name: 'places',
  initialState,

  reducers: {

    setSelectedPlace: (state, action) => {

      state.selectedPlace = action.payload;

      state.searchHistory.unshift(action.payload);
    },

  },

  extraReducers: (builder) => {

    builder

      .addCase(saveFavouritePlace.pending, (state) => {
        state.loading = true;
      })

      .addCase(saveFavouritePlace.fulfilled, (state, action) => {

        state.loading = false;

        state.favourites.push(action.payload);
      })

      .addCase(saveFavouritePlace.rejected, (state, action) => {

        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export const { setSelectedPlace } = placesSlice.actions;

export default placesSlice.reducer;