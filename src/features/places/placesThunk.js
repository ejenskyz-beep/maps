import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const saveFavouritePlace = createAsyncThunk(
  'places/saveFavouritePlace',

  async (place) => {

    const response = await axios.post(
      'http://localhost:8080/api/favourites',
      place
    );

    return response.data;
  }
);