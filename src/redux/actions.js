import {
  FETCH_JOBS_REQUEST,
  FETCH_JOBS_SUCCESS,
  FETCH_JOBS_ERROR,
  ADD_FAVORITE,
  REMOVE_FAVORITE,
} from "./actionTypes";

export const addFavorite = (company) => ({
  type: ADD_FAVORITE,
  payload: company,
});

export const removeFavorite = (company) => ({
  type: REMOVE_FAVORITE,
  payload: company,
});


export const fetchJobs = (query) => {
  return async (dispatch) => {
    try {
      dispatch({ type: FETCH_JOBS_REQUEST });

      const res = await fetch(
        `https://strive-benchmark.herokuapp.com/api/jobs?search=${query}&limit=20`
      );

      if (!res.ok) throw new Error("Errore nel recupero dei dati");

      const data = await res.json();

      dispatch({
        type: FETCH_JOBS_SUCCESS,
        payload: data.data,
      });

    } catch (error) {
      dispatch({
        type: FETCH_JOBS_ERROR,
        payload: error.message,
      });
    }
  };
};
