//  import React from 'react'
//  import axios from 'axios'
//  import {usenavigate} from 'react-router-dom'


//  function UpdateStudent() {
//   const [name,setname] = useState('');
//   const [email,setemail] = useState('');
//   const navigate = usenavigate();

//    function handleSubmit(e){
//     e.preventDefault();
//     axios.put('http://localhost:8081/update',{
//   id, name, email
//     })
//     .then(response => {
//       navigate('/');
//     })
//     .catch(error => {
//       console.error('Error updating student:', error);
//     });
//   }

//   return (
//     <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center">
//       <div className="w-1/2 bg-white rounded-lg p-5 shadow">
//         <h1 className="text-3xl font-bold mb-5">Update Student</h1>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setname(e.target.value)}
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               required
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setemail(e.target.value)}
//               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               required
//             />
//           </div>
//           <button
//             type="submit"
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//           >
//             Update
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default UpdateStudent;

  