import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOfficerData } from "../services/apiservices";
import { CheckIn } from "./checkin";

export const Home = () => {
  
    const navigate = useNavigate();

    const[loading,setLoading] = useState(false);
    const[offData,setOffData] = useState({})

    const params = useParams();

    const getOffierDatailsFromDb = async(id) => {
      try {
          const res = await getOfficerData(id);
          console.log(res);
          if(res.status==201){
            setOffData(res.data);
            setLoading(false);
          }
      } catch (error) {
          console.log(error);

      }
    }

    useEffect(()=>{
      getOffierDatailsFromDb(params.id);
    },[])




    if(loading){
      return <h1> LOAIDNG..............</h1>
    }

    if(offData.isAdmin){
        return (
          <div style={{ ...styles.page, backgroundImage: "url('https://www.rgukt.ac.in/assets/images/slides/slide-5.jpeg')" }}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h1 style={styles.title}>🎓 Student Permission Portal</h1>

          <button style={styles.buttonPrimary} onClick={()=>navigate(`/home/${offData.username}/securitydata`)}>
            ✅ Security Data Entering
          </button>

          <button style={styles.buttonSecondary} onClick={()=>navigate(`/home/${offData.username}/addstudent`)}>
            📝 Student Data Entering
          </button>
        </div>
      </div>
    </div>
        )
    }else if(!offData.isAdmin){
      return (
        <CheckIn />
      )
    }else{
      return <h1> Loading.....</h1>
    }
};

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundSize: "cover",
    backgroundPosition: "center",
    fontFamily: "Arial, sans-serif",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",  // dark overlay for readability
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "400px",
    zIndex: 1,
  },
  title: {
    marginBottom: "30px",
    color: "#333",
    fontSize:"1.5rem",
  },
  buttonPrimary: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #43cea2, #185a9d)",
    color: "#fff",
    fontWeight: "bold",
  },
  buttonSecondary: {
    width: "100%",
    padding: "15px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #f7971e, #ffd200)",
    color: "#333",
    fontWeight: "bold",
  },
}
