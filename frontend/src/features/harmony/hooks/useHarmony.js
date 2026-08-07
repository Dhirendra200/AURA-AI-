import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  harmonyStart,
  harmonySuccess,
  harmonyFailure,
} from "../slice/harmonySlice";
import { generateHarmonyReport } from "../api/harmony.api";

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

const useHarmony = () => {
  const dispatch = useDispatch();
  const harmonyState = useSelector((state) => state.harmony);

  const createHarmonyReport = useCallback(
    async (roomId) => {
      try {
        dispatch(harmonyStart());

        const response = await generateHarmonyReport(roomId);

        dispatch(harmonySuccess(response.harmony));
        return response.harmony;
      } catch (error) {
        dispatch(
          harmonyFailure(
            getErrorMessage(error, "Unable to generate harmony report."),
          ),
        );
        throw error;
      }
    },
    [dispatch],
  );

  return {
    ...harmonyState,
    createHarmonyReport,
  };
};

export default useHarmony;