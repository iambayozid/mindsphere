import { Settings } from "lucide-react";
import React from "react";

function Page() {
  return (
    <>
      <section className="w-full h-screen bg-white p-10">
        <div className="w-40 border-r h-full">
          <div>
            <h1>
              <span className="font-semibold">Mind</span>sphere
            </h1>
          </div>
          <div>
            <Settings/>
          </div>
        </div>
      </section>
    </>
  );
}

export default Page;
