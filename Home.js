import React, { useState } from "react";

function Home() {

const [service,setService]=useState(null);


/* SERVICES DATA */

const servicesData={

emergency:{
title:"Emergency Care",
image:"https://img.freepik.com/free-photo/ambulance-hospital_23-2148980730.jpg",
text:`
CityCare Hospital provides 24/7 Emergency Medical Services.

• Accident Treatment
• Heart Attack Care
• Stroke Treatment
• ICU Support
• Emergency Surgery

Response Time: 10 Minutes
`
},

doctors:{
title:"Expert Doctors",
image:"https://img.freepik.com/free-photo/team-doctors-standing-hospital_23-2148827774.jpg",
text:`
Our hospital has experienced doctors.

• Cardiologist
• Neurologist
• Dentist
• Pediatrician
• Orthopedic

Total Doctors: 25+
`
},

equipment:{
title:"Modern Equipment",
image:"https://img.freepik.com/free-photo/medical-equipment-hospital-room_23-2148980723.jpg",
text:`
Advanced medical technology available.

• MRI Scan
• CT Scan
• Digital X-Ray
• ICU Monitors
• ECG Machine

Technology: Advanced Digital
`
},

booking:{
title:"Online Booking",
image:"https://img.freepik.com/free-photo/doctor-working-laptop_23-2148827779.jpg",
text:`
Easy online appointment booking.

1 Select Doctor
2 Choose Date
3 Choose Time
4 Enter Details
5 Confirm

Benefits:

• No Waiting
• Instant Booking
• History Saved
`
}

};


return(

<div style={pageBg}>


{/* CENTER BOX */}

<div style={container}>


{/* HERO */}

<div style={hero}>

<h1 style={title}>
   <cd> WEL COME TO </cd>
🏥 CITYCARE HOSPITAL
</h1>

<p style={subtitle}>
Trusted Healthcare For Your Family
</p>

<p style={tagline}>
24/7 Emergency • 25+ Doctors • Modern Equipment
</p>

</div>



{/* SERVICES TITLE */}

<h2 style={serviceTitle}>
Hospital Services
</h2>



{/* SERVICES */}

<div style={services}>


<div style={card} onClick={()=>setService("emergency")}>

<img
src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
style={icon}
/>

<h3>Emergency Care</h3>
<p>24 Hours Service</p>

</div>



<div style={card} onClick={()=>setService("doctors")}>

<img
src="https://cdn-icons-png.flaticon.com/512/2785/2785544.png"
style={icon}
/>

<h3>Expert Doctors</h3>
<p>25+ Specialists</p>

</div>



<div style={card} onClick={()=>setService("equipment")}>

<img
src="https://cdn-icons-png.flaticon.com/512/2966/2966480.png"
style={icon}
/>

<h3>Modern Equipment</h3>
<p>Advanced Machines</p>

</div>



<div style={card} onClick={()=>setService("booking")}>

<img
src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
style={icon}
/>

<h3>Online Booking</h3>
<p>Easy Appointment</p>

</div>


</div>



{/* DETAILS */}

{service && (

<div style={detailsBox}>

<h2 style={{textAlign:"center"}}>
{servicesData[service].title}
</h2>

<img
src={servicesData[service].image}
style={serviceImg}
/>

<pre style={detailsText}>
{servicesData[service].text}
</pre>

</div>

)}



{/* ABOUT */}

<div style={about}>

<h2 style={aboutTitle}>
About CityCare Hospital
</h2>

<p style={aboutText}>
CityCare Hospital provides quality healthcare services with
experienced doctors and modern technology.
</p>

<p style={aboutText}>
We treat heart diseases, dental problems, child healthcare,
neurological disorders and general medicine.
</p>


<h3 style={featureTitle}>
Hospital Facilities
</h3>


<div style={features}>


<div style={featureCard}>
✔ 24 Hours Emergency
</div>

<div style={featureCard}>
✔ Experienced Doctors
</div>

<div style={featureCard}>
✔ ICU Support
</div>

<div style={featureCard}>
✔ Laboratory Testing
</div>

<div style={featureCard}>
✔ Pharmacy Service
</div>

<div style={featureCard}>
✔ Online Appointment
</div>


</div>

</div>


</div>

</div>

);

}



/* PAGE BACKGROUND */

const pageBg={

minHeight:"100vh",

padding:"20px",

backgroundImage:
"url(https://img.freepik.com/free-photo/blur-hospital_1203-7972.jpg)",

backgroundSize:"cover",

backgroundPosition:"center"

};



/* CENTER CONTAINER */

const container={

margin:"auto",

width:"95%",

maxWidth:"1100px"

};



/* HERO */

const hero={

background:"rgba(255,255,255,0.95)",

padding:"40px",

borderRadius:"15px",

textAlign:"center",

boxShadow:"0px 5px 15px gray"

};



const title={

fontSize:"42px",

color:"#0077b6"

};



const subtitle={

fontSize:"20px",

fontWeight:"bold"

};



const tagline={

marginTop:"10px"

};



/* SERVICES TITLE */

const serviceTitle={

marginTop:"40px",

background:"white",

padding:"10px",

width:"260px",

borderRadius:"10px",

textAlign:"center",

marginLeft:"auto",

marginRight:"auto"

};



/* SERVICES */

const services={

display:"flex",

justifyContent:"center",

gap:"25px",

marginTop:"20px",

flexWrap:"wrap"

};



const card={

background:"white",

padding:"20px",

width:"230px",

textAlign:"center",

borderRadius:"15px",

boxShadow:"0px 4px 10px gray",

cursor:"pointer"

};



const icon={

width:"70px"

};



/* DETAILS */

const detailsBox={

margin:"30px auto",

background:"white",

padding:"25px",

borderRadius:"15px",

boxShadow:"0px 4px 10px gray",

width:"90%",

maxWidth:"800px"

};



const serviceImg={

width:"100%",

borderRadius:"10px",

margin:"10px 0"

};



const detailsText={

fontSize:"16px",

whiteSpace:"pre-wrap"

};



/* ABOUT */

const about={

marginTop:"40px",

background:"rgba(255,255,255,0.95)",

padding:"40px",

borderRadius:"15px",

boxShadow:"0px 4px 10px gray"

};



const aboutTitle={

fontSize:"30px",

color:"#0077b6"

};



const aboutText={

fontSize:"17px",

marginTop:"10px"

};



const featureTitle={

marginTop:"20px"

};



const features={

display:"flex",

justifyContent:"center",

gap:"15px",

flexWrap:"wrap",

marginTop:"10px"

};



const featureCard={

background:"#e3f2fd",

padding:"10px",

borderRadius:"8px",

width:"200px",

textAlign:"center"

};



export default Home;