import React ,{useEffect}from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import {db} from "../confing/firebase"
import "../css/Userdetail.css";


function Userdetail(){
     const [users,setUsers]=React.useState([])
     const getAllUsers = async () =>{
      try{
     const snapshot = await getDocs(collection(db, "users"));

      const userList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUsers(userList);
      }catch(err){ 
        console.error("Error fetching users:",err)
      }
     }

     const deleteUser = async (id) => {
  try {
    await deleteDoc(doc(db, "users", id));
    setUsers(users.filter((user) => user.id !== id));
    alert("User deleted successfully");
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

      useEffect(()=>{
        getAllUsers()
      },[])
    return(
        <>
        


<div class="container mt-5">
  <div class="card admin-card shadow-lg">
    
    
    <div class="card-header admin-header d-flex justify-content-between align-items-center">
      <h4 class="mb-0">👨‍💼 Admin Panel - Users</h4>
    </div>

    <div class="card-body">

      <div class="table-responsive">
        <table class="table table-hover table-bordered align-middle text-center user-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>

        <tbody>
  {users.map((user, index) => (
    <tr key={user.id}>
      <td>{index + 1}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
      <td>
        {user.createdAt?.toDate
          ? user.createdAt.toDate().toLocaleString()
          : "-"}
      </td>
     <td>
  <i
    className="bi bi-trash-fill text-danger"
    style={{ cursor: "pointer", fontSize: "18px" }}
    onClick={() => deleteUser(user.id)}
  ></i>
</td>

    </tr>
  ))}
</tbody>

        </table>
      </div>

    </div>
  </div>
</div>


        </>
    )
}
export default Userdetail;