import { useState } from "react";
import { getStudentsData, modifyAllowed, modifyDeny } from "../services/apiservices";

export const CheckIn = () => {

    const[studentsData,setStudentsData] = useState([]);
    const [studentId, setStudentId] = useState("");


    const getDetails = async() => {
        if(!studentId){
          return ;
        }
        try {
          const res = await getStudentsData(studentId);
          console.log(res);
          if(res.status===201){
            setStudentsData(res.data);
          }
        } catch (error) {
          console.log(error);
        }
    }

    console.log(studentsData)

  const [showGuardian, setShowGuardian] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!studentId.trim()) {
      alert("Please enter Student ID");
      return;
    }
    setShowGuardian(true);
    getDetails();
  };

  const handleAllow = async() => {
    const res = await modifyAllowed(studentsData[0]);
    console.log("MODIFY:"+res);
    setShowSuccess(true);
    setShowGuardian(false);
    setStudentId(""); // clear ID
  };

  const handleDeny = async() => {
    const res = await modifyDeny(studentsData[0]);
    setShowGuardian(false);
    setStudentId(""); // clear ID
    alert("Permission Denied");
  };

  return (
    <>
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center p-6"
      style={{
        backgroundImage:
          "url('https://media.telanganatoday.com/wp-content/uploads/2023/05/RGUKT-Basar.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-6xl flex gap-6">
        {/* STUDENT ENTRY */}
        <div className="bg-white rounded-2xl shadow-xl p-6 w-1/2">
          <h1 className="text-2xl font-bold text-blue-600 text-center mb-6">
            Student Entry
          </h1>
          <form onSubmit={handleFormSubmit}> 
          <label className="font-semibold block mb-2">Student ID</label>
          <input
            type="text"
            placeholder="Enter Student ID"
            className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-500"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <button
            onClick={handleFormSubmit}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>
          </form>
        </div>

        {/* GUARDIAN VERIFICATION */}
        {showGuardian && (studentsData.length==0? <div className="bg-white rounded-2xl shadow-xl p-6 w-1/2 flex items-center justify-center">
                <h1 className="text-5xl font-bold text-green-600 text-center">
                  Invalid ID
                </h1>
            </div>:(
          <div className="bg-white rounded-2xl shadow-xl p-6 w-1/2">
            <h1 className="text-2xl font-bold text-green-600 text-center mb-4">
              Guardian Verification
            </h1>

            <div className="border rounded-xl p-4 mb-6 text-sm">
              <p className="font-semibold">
                Student ID:{" "}
                <span className="text-blue-600">{studentsData[0].studentId}</span>
              </p>
              <p><b>Guardian 1:</b> {studentsData[0].guardians[0].name} ({studentsData[0].guardians[0].relation})</p>
              <p><b>Guardian 2:</b> {studentsData[0].guardians[1].name} ({studentsData[0].guardians[1].relation})</p>
              <p><b>Guardian 3:</b> {studentsData[0].guardians[2].name} ({studentsData[0].guardians[2].relation})</p>
              <p><b>Contact:</b> {studentsData[0].phone}</p>
            </div>

            {/* GUARDIAN IMAGES */}
            <div className="flex justify-between mb-6">
              { studentsData[0].guardians.map((g, i) => (
                <div key={i} className="text-center">
                  <img
                    src={g.photo}
                    alt={g.relation}
                    className="w-24 h-24 rounded-xl object-cover cursor-pointer border hover:scale-105 transition"
                    onClick={() => setSelectedImage(g.photo)}
                  />
                  <p className="mt-2 text-sm font-medium">{g.relation}</p>
                </div>
              ))}
            </div>

            {/* ACTION BUTTONS */}
            {/* <div className="flex justify-center gap-6">
              <button
                onClick={handleAllow}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                CheckIn
              </button>
              <button
                onClick={handleDeny}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
              >
                Deny
              </button>
              <button
                onClick={handleDeny}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                CheckOut
              </button>
            </div> */}
            {
                studentsData[0].isAllowed?<div className="flex justify-center gap-6">
              <button
                onClick={handleDeny}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                CheckOut
              </button>
            </div>:<div className="flex justify-center gap-6">
              <button
                onClick={handleAllow}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                CheckIn
              </button>
              <button
                onClick={handleDeny}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
              >
                Deny
              </button>
            </div>
            }
          </div>
        ))}
      </div>

      {/* FULLSCREEN IMAGE */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white text-4xl font-bold"
          >
            ✕
          </button>
          <img
            src={selectedImage}
            alt="Guardian"
            className="w-screen h-screen object-contain"
          />
        </div>
      )}

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-80 text-center shadow-2xl">
            <h2 className="text-xl font-bold text-green-600 mb-2">
              Successful Verification
            </h2>
            <p className="text-gray-600 mb-4">
              Permission granted successfully.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>

      </>

    )
}