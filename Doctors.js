import React from "react";
import { useNavigate } from "react-router-dom";
import doctors from "../data/doctorsData";

function Doctors({ setSelectedDoctor }) {

const navigate = useNavigate();

const selectDoctor = (doctor) => {
setSelectedDoctor(doctor);
navigate("/appointment");
};

return(

<div style={pageBg}>

<div style={overlay}></div> {/* ⭐ Advanced Overlay */}

<div style={box}>

<h2 style={title}>Our Doctors</h2>

<div style={doctorsRow}>

{doctors.map((doc,index)=>(

<div key={index} style={card}>

<img
src={doc.image}
style={img}
alt="doctor"
/>

<h3>{doc.name}</h3>

<p>Specialist: {doc.specialist}</p>

<p>Experience: {doc.experience}</p>

<button
style={btn}
onClick={()=>selectDoctor(doc)}
>
Book Appointment
</button>

</div>

))}

</div>

</div>

</div>

);
}


/* ================= ADVANCED BACKGROUND ================= */

const pageBg={

minHeight:"100vh",

padding:"30px",

position:"relative",

backgroundImage:
"url(https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80)",

backgroundSize:"cover",

backgroundPosition:"center",

backgroundAttachment:"fixed",

overflow:"hidden"

};


/* ⭐ DARK + GRADIENT GLASS OVERLAY */

const overlay = {

position:"absolute",

top:0,
left:0,
right:0,
bottom:0,

background: "linear-gradient(135deg, rgba(0,119,182,0.7), rgba(0,180,216,0.6))",

backdropFilter:"blur(6px)",

zIndex:0

};


/* MAIN BOX */

const box={

position:"relative",

zIndex:1,

background:"rgba(255,255,255,0.95)",

padding:"30px",

borderRadius:"20px",

boxShadow:"0px 15px 40px rgba(0,0,0,0.3)",

width:"90%",

margin:"auto"

};


/* TITLE CENTER */

const title={

textAlign:"center",

marginBottom:"30px",

color:"#0077b6",

fontSize:"32px",

fontWeight:"bold",

letterSpacing:"1px"

};


/* 3 DOCTORS PER ROW */

const doctorsRow={

display:"grid",

gridTemplateColumns:"repeat(3, 1fr)",

gap:"25px",

justifyItems:"center"

};


/* CARD */

const card={

width:"250px",

background:"white",

padding:"15px",

borderRadius:"15px",

textAlign:"center",

boxShadow:"0px 10px 25px rgba(0,0,0,0.2)",

transition:"0.3s"

};


/* IMAGE */

const img={

width:"100%",

height:"200px",

borderRadius:"12px",

objectFit:"cover"

};


/* BUTTON */

const btn={

marginTop:"10px",

background:"linear-gradient(45deg,#0077b6,#00b4d8)",

color:"white",

border:"none",

padding:"10px",

borderRadius:"8px",

cursor:"pointer",

width:"100%",

fontWeight:"bold"

};

export default Doctors;