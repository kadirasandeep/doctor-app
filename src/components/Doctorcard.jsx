import React from 'react'
function Doctorcard({name,specialization,gender}) {
     // props are the read only inputs used to pass informatin
    // to the child component-props is an object
  return (
    <div className="card">
      <div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
          width="100" height='100%'
        />
      </div>

      <h2>{name}</h2>
      <h4>{specialization}</h4>
      <p>{gender}</p>

      <button>View Details</button>
    </div>
  );
}

export default Doctorcard;
