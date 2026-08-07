import { useCallback } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  reportStart,
  reportSuccess,
  reportFailure,
} from "../slice/reportSlice";

import {
  generateReport,
} from "../api/report.api";

const getErrorMessage = (
  error,
  fallback,
) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const useReport = () => {
  const dispatch =
    useDispatch();

  const reportState =
    useSelector(
      (state) => state.report,
    );

  const createReport =
    useCallback(
      async (roomId) => {
        try {
          dispatch(reportStart());

          const response =
            await generateReport(
              roomId,
            );

          dispatch(
            reportSuccess(
              response.report,
            ),
          );

          return response.report;
        } catch (error) {
          dispatch(
            reportFailure(
              getErrorMessage(
                error,
                "Unable to generate report.",
              ),
            ),
          );

          throw error;
        }
      },
      [dispatch],
    );

  return {
    ...reportState,

    createReport,
  };
};

export default useReport;