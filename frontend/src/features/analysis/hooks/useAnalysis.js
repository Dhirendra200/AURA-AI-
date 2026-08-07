import { useCallback } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  analysisStart,
  analysisSuccess,
  analysisFailure,
} from "../slice/analysisSlice";

import {
  analyzeRoom,
} from "../api/analysis.api";

const getError = (
  error,
  fallback,
) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const useAnalysis = () => {
  const dispatch =
    useDispatch();

  const analysisState =
    useSelector(
      (state) =>
        state.analysis,
    );

  const runAnalysis =
    useCallback(
      async (roomId) => {
        try {
          dispatch(
            analysisStart(),
          );

          const response =
            await analyzeRoom(
              roomId,
            );

          dispatch(
            analysisSuccess(
              response.analysis,
            ),
          );

          return response.analysis;
        } catch (error) {
          dispatch(
            analysisFailure(
              getError(
                error,
                "AI analysis failed.",
              ),
            ),
          );

          throw error;
        }
      },
      [dispatch],
    );

  return {
    ...analysisState,

    runAnalysis,
  };
};

export default useAnalysis;