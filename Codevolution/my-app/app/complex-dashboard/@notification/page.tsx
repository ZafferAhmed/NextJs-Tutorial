import Card from "@/app/components/card";
import Link from "next/link";
import React from "react";

const Notifications = () => {
  return (
    <>
      <Card>
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold">Notifications</h1>
          <div className="mt-2 flex justify-end">
            <Link
              href="/complex-dashboard/archived"
              className="text-blue-500 mr-4"
            >
              Archived
            </Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default Notifications;
