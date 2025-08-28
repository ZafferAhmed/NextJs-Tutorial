"use client";
import React from "react";

interface ErrorSimulatorProps {
  message: string;
}

const ErrorSimulator = ({ message }: ErrorSimulatorProps) => {
  const [error, setError] = React.useState(false);

  if (error) throw new Error(message);

  return (
    <button
      title="Simulate an Error"
      onClick={() => setError(true)}
      className="bg-red-950 text-red-500 rounded p-1 leading-none font-semibold text-xs"
    >
      Simulate Error
    </button>
  );
};

interface Props {
  children: React.ReactNode;
}

const ErrorWrapper = ({ children }: Props) => {
  return (
    <div className="flex flex-col rounded-lg mt-8 relative p-4 border border-gray-300">
      <div className="absolute top-2 left-4 -translate-y-1/2">
        <ErrorSimulator message="Simulated Error in root layout" />
      </div>
      {children}
    </div>
  );
};

export default ErrorWrapper;
