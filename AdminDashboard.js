import React, { useEffect, useState } from "react";
import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
CartesianGrid,
PieChart,
Pie,
Cell,
Legend,
LineChart,
Line
} from "recharts";

function AdminDashboard() {

const [appointments,setAppointments]=useState([]);


/* LOAD DATA */

useEffect(()=>{

const saved =
JSON.parse(localStorage.getItem("appointments")) || [];

setAppointments(saved);

},[]);



/* TOTAL APPOINTMENTS */

const totalAppointments = appointments.length;


/* TODAY APPOINTMENTS */

const today = new Date().toISOString().slice(0,10);

const todayAppointments =
appointments.filter(a=>a.date===today);



/* TOTAL REVENUE */

const totalRevenue = appointments.reduce((t,a)=>{

return t + parseInt(a.fee || 500);

},0);



/* DAILY GRAPH */

const dailyObj={};

appointments.forEach(a=>{

if(!dailyObj[a.date]){
dailyObj[a.date]=0;
}

dailyObj[a.date]++;

});


const dailyData =
Object.keys(dailyObj)
.sort()
.map(d=>({

date:d,
count:dailyObj[d]

}));



/* REVENUE GRAPH */

const revenueObj={};

appointments.forEach(a=>{

if(!revenueObj[a.date]){
revenueObj[a.date]=0;
}

revenueObj[a.date]+=parseInt(a.fee || 500);

});


const revenueData =
Object.keys(revenueObj)
.sort()
.map(d=>({

date:d,
revenue:revenueObj[d]

}));



/* DOCTOR GRAPH */

const doctorObj={};

appointments.forEach(a=>{

if(!doctorObj[a.doctorName]){
doctorObj[a.doctorName]=0;
}

doctorObj[a.doctorName]++;

});


const doctorData =
Object.keys(doctorObj).map(d=>({

name:d,
value:doctorObj[d]

}));



/* GRAPH COLORS */

const colors=[
"#ff6b6b",
"#4dabf7",
"#51cf66",
"#ffd43b",
"#845ef7",
"#ff922b"
];



return(

<div style={pageBg}>


<div style={card}>

<h1 style={title}>
🏥 Hospital Admin Dashboard
</h1>



{/* SUMMARY BOX */}

<div style={summary}>


<div style={box}>
<h3>Total Appointments</h3>
<h2>{totalAppointments}</h2>
</div>


<div style={box}>
<h3>Today Appointments</h3>
<h2>{todayAppointments.length}</h2>
</div>


<div style={box}>
<h3>Total Revenue</h3>
<h2>₹ {totalRevenue}</h2>
</div>


</div>



{/* DAILY APPOINTMENT GRAPH */}

<h2 style={heading}>
📊 Daily Appointments
</h2>

<BarChart
width={850}
height={300}
data={dailyData}
>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="date"/>

<YAxis/>

<Tooltip/>

<Bar
dataKey="count"
fill="#4dabf7"
/>

</BarChart>



{/* REVENUE GRAPH */}

<h2 style={heading}>
💰 Revenue Graph
</h2>

<LineChart
width={850}
height={300}
data={revenueData}
>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="date"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="revenue"
stroke="#ff6b6b"
strokeWidth={3}
/>

</LineChart>



{/* DOCTOR PIE GRAPH */}

<h2 style={heading}>
👨‍⚕ Doctor Distribution
</h2>

<PieChart width={500} height={350}>

<Pie
data={doctorData}
dataKey="value"
cx="50%"
cy="50%"
outerRadius={120}
label
>

{doctorData.map((e,i)=>(

<Cell
key={i}
fill={colors[i%colors.length]}
/>

))}

</Pie>

<Legend/>

</PieChart>



{/* PREVIOUS HISTORY */}

<h2 style={heading}>
📅 Previous Appointment History
</h2>


<table style={table}>

<thead>

<tr style={thead}>

<th>Doctor</th>
<th>Patient</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
<th>Fee</th>

</tr>

</thead>


<tbody>

{appointments
.sort((a,b)=> new Date(b.date) - new Date(a.date))
.map((a,index)=>(

<tr key={index} style={row}>

<td>{a.doctorName}</td>

<td>{a.patient}</td>

<td>{a.date}</td>

<td>{a.time}</td>

<td>{a.status}</td>

<td>₹ {a.fee || 500}</td>

</tr>

))}

</tbody>

</table>



</div>

</div>

);

}



/* STYLE */


const pageBg={

minHeight:"100vh",

padding:"30px",

background:
"linear-gradient(to right,#e3f2fd,#ffffff)"

};


const card={

background:"white",

padding:"30px",

borderRadius:"15px",

boxShadow:"0px 5px 15px gray",

width:"950px",

margin:"auto"

};


const title={

textAlign:"center",
color:"#1976d2",
marginBottom:"20px"

};


const heading={

marginTop:"25px",
color:"#1976d2"

};


const summary={

display:"flex",
gap:"20px",
justifyContent:"center",
marginBottom:"20px"

};


const box={

background:"#e3f2fd",

padding:"20px",

borderRadius:"10px",

width:"220px",

textAlign:"center",

boxShadow:"0px 2px 5px gray"

};



const table={

width:"100%",

marginTop:"20px",

borderCollapse:"collapse"

};


const thead={

background:"#1976d2",

color:"white"

};


const row={

textAlign:"center",

borderBottom:"1px solid gray",

height:"40px"

};


export default AdminDashboard;