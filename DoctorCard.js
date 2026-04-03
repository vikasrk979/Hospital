import React from "react";
import { useNavigate } from "react-router-dom";

function DoctorCard({ doctor }) {

const navigate = useNavigate();

const bookAppointment = () => {

navigate("/appointment", {
state: doctor
});

};

return (

<div style={card}>


<img
src={doctor.image}
alt={doctor.name}
style={img}
/>


<h3 style={name}>
{doctor.name}
</h3>


<p style={text}>
<b>Specialist:</b> {doctor.specialist}
</p>


<p style={text}>
<b>Experience:</b> {doctor.experience}
</p>


<button
style={button}
onClick={bookAppointment}
>

Book Appointment

</button>


</div>

);

}


/* LIGHT HOSPITAL UI */

const card={

background:"white",

padding:"20px",

width:"250px",

borderRadius:"15px",

boxShadow:"0px 4px 12px lightgray",

textAlign:"center",

transition:"0.3s",

cursor:"pointer"

};


const img={

width:"100%",

height:"200px",

borderRadius:"12px",

objectFit:"cover",

marginBottom:"10px"

};


const name={

color:"#0077b6",

marginBottom:"10px"

};


const text={

fontSize:"15px",

margin:"5px 0"

};


const button={

marginTop:"10px",

background:"#0077b6",

color:"white",

border:"none",

padding:"10px 20px",

borderRadius:"8px",

cursor:"pointer",

fontWeight:"bold"

};


export default DoctorCard;