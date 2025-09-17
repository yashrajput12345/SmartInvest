import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        
       <Link className="nav-link active p-2 btn btn-primary fs-5 mb-5"  style={{ width: "20%", margin: "0 auto" }} aria-current="page" to="/signup">
                 Signup Now
         </Link>
      </div>
    </div>
  );
}

export default Universe;
