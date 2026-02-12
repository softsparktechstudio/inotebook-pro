import React, { useContext } from "react";
import { NoteContext } from "../context/NoteContext";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  const { notes } = useContext(NoteContext);

  return (
    <>
      <Sidebar />
      <div className="main-content">
        <div className="row">

          <div className="col-md-4">
            <div className="card card-custom p-4 text-center">
              <h3>{notes.length}</h3>
              <p>Total Notes</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-custom p-4 text-center">
              <h3>
                {[...new Set(notes.map(n => n.category))].length}
              </h3>
              <p>Categories</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
