import React ,{useState} from "react";
import Payment from "./Payment";
import { useNavigate } from "react-router-dom";
import Details from "./Details";

export default function PlaceCard({ place,load}) {
const [details,setdetails]=useState(false);

const navigate=useNavigate()

const handlePayment=()=>{
load(true);
 setTimeout(()=>{

navigate("/Payment");
 },2000) 


 
}

const Detailsshow=()=>{
  
  setdetails(true)
console.log(place.id)
}

const Detailshide=()=>{
   setdetails(false)
}



if(details){
 
  return <Details props={Detailshide}  onedet={place}    />
  
}
  return (
   
    <article className="card"  style={details===true?{filter:"blur(4px)"}:{}}>
      <div className="card-image">
        <img  src={place.image} alt={place.name} loading="lazy" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{place.name}</h3>
        <p className="card-desc">{place.description}</p>
        <div className="card-meta">
          <span className="rating">★ {place.rating}</span>
          <span className="duration">{place.duration}</span>
        </div>
        <div className="card-bottom">
          <div className="price">
            <span className="amount"> ₹{place.price}</span>
          </div>
         
          
        </div>
        <div style={{display:'flex',flexDirection:"row",gap:"50px",width:"100%",justifyContent:"center",marginTop:"10px"}}> 
           <button className="btn-primary" onClick={()=>{Detailsshow()}}>Details</button>
          <button className="btn-primary" onClick={()=>{handlePayment()}}>Book Now</button>
          </div>
         
      </div>

   
    </article>
    
    
  );
}
