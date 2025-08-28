import React from "react";
import ClientComponentOne from "./client-component-one";
import ServerComponentTwo from "./server-component-two";

const ServerComponentOne = () => {
  return (
    <div>
      <h1>Server Component One</h1>
      <ClientComponentOne>
        <ServerComponentTwo />
      </ClientComponentOne>
    </div>
  );
};

export default ServerComponentOne;
