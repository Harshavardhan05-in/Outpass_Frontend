import { useState } from "react";
import { addStudentData, getOfficerData } from "../services/apiservices";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

const CLOUD_NAME = "dyc89dtkh";
const UPLOAD_PRESET = "parent_images";

export const AddDetailsPage = () => {
  const [uploadingIndex, setUploadingIndex] = useState(null);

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
  
  
  


  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    className: "",
    phone: "",
    guardians: [
      { name: "", relation: "", photo: "" },
      { name: "", relation: "", photo: "" },
      { name: "", relation: "", photo: "" }
    ]
  });

  // ------------------ BASIC INPUT HANDLER ------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ------------------ GUARDIAN INPUT HANDLER ------------------
  const handleGuardianChange = (index, field, value) => {
    const updatedGuardians = [...formData.guardians];
    updatedGuardians[index][field] = value;
    setFormData((prev) => ({ ...prev, guardians: updatedGuardians }));
  };

  // ------------------ CLOUDINARY IMAGE UPLOAD ------------------
  const uploadToCloudinary = async (file, index) => {
    if (!file) return;

    setUploadingIndex(index);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: data
        }
      );

      const uploaded = await res.json();

      handleGuardianChange(index, "photo", uploaded.secure_url);
    } catch (error) {
      console.error("Cloudinary upload error:", error);
    } finally {
      setUploadingIndex(null);
    }
  };

  // ------------------ FORM SUBMIT ------------------
  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("FINAL STUDENT DATA:", formData);

    const startsWithB = /^[b]/i.test(formData.studentId);

    const startsWithC = /^[c]/i.test(formData.studentId);


    if(formData.studentId.length!=7 || startsWithB==false || !startsWithC==false || formData.phone.l ){
      console.log("ERROR");
      alert("Invalid Details");
      setFormData({
            studentId: "",
            name: "",
            className: "",
            phone: "",
            guardians: [
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" }
            ]
          })
    }else{
        try {
        const res = await addStudentData(formData);
        console.log("RESPONCE IS HERE:");
        console.log(res);
        if(res.status==201){
          alert("Student Details Added Sucessfully!");
          console.log(offData)
          navigate(`/home/${offData.username}`);
        }else{
          alert("Error! Details Not Added");
          setFormData({
            studentId: "",
            name: "",
            className: "",
            phone: "",
            guardians: [
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" }
            ]
          })
        }
      } catch (error) {

        console.log(error);
         alert("Error! Details Not Added");
          setFormData({
            studentId: "",
            name: "",
            className: "",
            phone: "",
            guardians: [
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" },
              { name: "", relation: "", photo: "" }
            ]
          })
    }
    }   
  };

    
  if(loading){
    return <h1> LOAIDNG..............</h1>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Student Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Student Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="studentId"
              placeholder="Student ID"
              value={formData.studentId}
              onChange={handleChange}
              required
              className="input"
            />
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input"
            />
            <input
              type="text"
              name="className"
              placeholder="Class"
              value={formData.className}
              onChange={handleChange}
              required
              className="input"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="input"
            />
          </div>

          {/* Guardians Section */}
          {formData.guardians.map((guardian, index) => (
            <div key={index} className="border rounded-xl p-5 space-y-4">
              <h3 className="font-semibold text-lg text-indigo-700">
                Guardian {index + 1}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Guardian Name"
                  value={guardian.name}
                  onChange={(e) =>
                    handleGuardianChange(index, "name", e.target.value)
                  }
                  required
                  className="input"
                />
                <input
                  type="text"
                  placeholder="Relation"
                  value={guardian.relation}
                  onChange={(e) =>
                    handleGuardianChange(index, "relation", e.target.value)
                  }
                  required
                  className="input"
                />
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  uploadToCloudinary(e.target.files[0], index)
                }
                className="w-full text-sm text-gray-600"
              />

              {uploadingIndex === index && (
                <p className="text-sm text-blue-600">Uploading image...</p>
              )}

              {guardian.photo && (
                <img
                  src={guardian.photo}
                  alt="Guardian Preview"
                  className="h-24 rounded-lg border"
                />
              )}
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
};

