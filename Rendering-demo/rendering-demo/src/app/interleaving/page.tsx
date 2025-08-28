import React from "react";
import ClientComponentOne from "../components/client-component-one";
import ServerComponentOne from "../components/server-component-one";

const InterLeaving = () => {
  return (
    <>
      <div>
        <h1>Inter Leaving</h1>
        <ClientComponentOne>
            <ServerComponentOne/>
        </ClientComponentOne>
      </div>
    </>
  );
}; 

export default InterLeaving;
