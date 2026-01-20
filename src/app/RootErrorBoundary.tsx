import {useRouteError} from "react-router-dom";
import {ErrorPage} from "../pages/ErrorPage/ErrorPage";
import {LocationAndReg, SecondHeader, ThirdHeader} from "../widgets";

export const RootErrorBoundary = () => {
  const error = useRouteError();

  return (
    <>
      <LocationAndReg />
      <SecondHeader />
      <ThirdHeader />
      <main>
        <ErrorPage error={error} />
      </main>
    </>
  );
};