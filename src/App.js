import './App.css';

import {
  GoogleMap,
  useJsApiLoader,
  StandaloneSearchBox,
} from '@react-google-maps/api';

import { useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { setSelectedPlace } from './features/places/placesSlice';

import { saveFavouritePlace } from './features/places/placesThunk';

function App() {

  const inputref = useRef(null);

  const dispatch = useDispatch();

  const {
    selectedPlace,
    searchHistory,
    loading,
  } = useSelector((state) => state.places);

  const [mapCenter, setMapCenter] = useState({
    lat: 3.139,
    lng: 101.6869,
  });

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLEMAPS_API_KEY,
    libraries: ['places'],
  });

  const handleOnPlacesChanged = () => {

    const places = inputref.current.getPlaces();

    if (places.length > 0) {

      const place = places[0];

      const formattedPlace = {

        name: place.name,

        address: place.formatted_address,

        lat: place.geometry.location.lat(),

        lng: place.geometry.location.lng(),
      };

      dispatch(setSelectedPlace(formattedPlace));

      setMapCenter({
        lat: formattedPlace.lat,
        lng: formattedPlace.lng,
      });
    }
  };

  const handleSaveFavourite = () => {

    dispatch(saveFavouritePlace(selectedPlace));
  };

  return (
    <div className="container py-5">

      <div className="row">

        <div className="col-md-8">

          <div className="card shadow-lg border-0 rounded-4">

            <div className="card-body">

              <h2 className="mb-4 text-center">
                Google Places Search
              </h2>

              {isLoaded && (

                <StandaloneSearchBox
                  onLoad={(ref) => (inputref.current = ref)}
                  onPlacesChanged={handleOnPlacesChanged}
                >

                  <input
                    type="text"
                    placeholder="Search location..."
                    className="form-control mb-3"
                  />

                </StandaloneSearchBox>
              )}

              {selectedPlace && (

                <div className="alert alert-primary">

                  <h5>{selectedPlace.name}</h5>

                  <p>{selectedPlace.address}</p>

                  <button
                    className="btn btn-success"
                    onClick={handleSaveFavourite}
                  >

                    {loading
                      ? 'Saving...'
                      : 'Save Favourite'}

                  </button>

                </div>
              )}

              {isLoaded && (

                <GoogleMap
                  mapContainerStyle={{
                    width: '100%',
                    height: '400px',
                    borderRadius: '15px',
                  }}
                  center={mapCenter}
                  zoom={15}
                />
              )}

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow rounded-4">

            <div className="card-body">

              <h4>Search History</h4>

              {searchHistory.map((place, index) => (

                <div
                  key={index}
                  className="border-bottom py-2"
                >

                  <strong>{place.name}</strong>

                  <p className="small text-muted mb-0">
                    {place.address}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;