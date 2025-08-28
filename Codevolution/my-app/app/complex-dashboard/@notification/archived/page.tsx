import Card from "@/app/components/card";
import Link from "next/link";
import React from "react";

const ArchivedNotifications = () => {
  return (
    <>
      <Card>
        <div className="flex flex-col text-center">
          <div>
            <h1 className="text-4xl font-bold">Archived Notifications</h1>
          </div>
          <div className="text-blue-500 mt-4 flex justify-end">
            <Link href="/complex-dashboard">Default</Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default ArchivedNotifications;
