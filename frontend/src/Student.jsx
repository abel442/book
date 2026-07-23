// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function Student() {

//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8081/api/student")
//       .then((response) => {
//         setStudents(response.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);


//   return (
//     <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center">

//       <div className="w-1/2 bg-white rounded-lg p-5 shadow">

//         <h1 className="text-3xl font-bold mb-5">
//           Student List
//         </h1>

//         <table className="w-full border">

//           <thead>
//             <tr className="bg-gray-200">
//               <th className="border p-2">Name</th>
//               <th className="border p-2">Email</th>
//             </tr>
//           </thead>

//           <tbody>

//             {students.map((data, i) => (
//               <tr key={i}>
//                 <td className="border p-2">
//                   {data.name}
//                 </td>

//                 <td className="border p-2">
//                   {data.EMAIL}
//                 </td>
//                 <td className="border p-2">
//                   <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Edit</button>
//                   <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ml-2">Delete</button>
//                 </td>

//               </tr>
//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

// export default Student;