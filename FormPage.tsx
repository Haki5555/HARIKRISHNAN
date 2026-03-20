import { useContext, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { UserContext } from "./UserContext";
import * as Yup from "yup";

const userSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  age: Yup.number()
    .typeError("Age must be a number")
    .required("Age is required"),
  status: Yup.string().required("Status is required"),
  address1: Yup.string().required("Address Line 1 is required"),
  address2: Yup.string().required("Address Line 2 is required")
});

const FormPage = () => {
  const [errors, setErrors] = useState<any>({});
  debugger
  const location = useLocation();
const editingUser = location.state;

  
const context = useContext(UserContext);
  const navigate = useNavigate();
  if (!context) return null;


const [name, setName] = useState("");
const [age, setAge] = useState("");
const [status, setStatus] = useState("");
const [address1, setAddress1] = useState("");
const [address2, setAddress2] = useState("");
useEffect(() => {
  if (editingUser) {
    setName(editingUser.name);
    setAge(editingUser.age);
    setStatus(editingUser.status);
    setAddress1(editingUser.address[0].address1);
    setAddress2(editingUser.address[0].address2);
  }
}, [editingUser]);
const { addUser, updateUser } = context;

const handleSubmit = async () => {

  const formData = {
    name,
    age,
    status,
    address1,
    address2
  };

  try {
type Address = {
  address1: string;
  address2: string;
};

 type User = {
  id: number;
  name: string;
  age: string;
  status: string;
  address: Address[];
};


    await userSchema.validate(formData, { abortEarly: false });

    setErrors({});

    const newUser: User = {
      id: editingUser ? editingUser.id : Date.now(),
      name,
      age,
      status,
      address: [
        {
          address1,
          address2
        }
      ]
    };

    if (editingUser) {
      updateUser(newUser);
    } else {
      addUser(newUser);
    }

    navigate("/list");

  } catch (validationErrors: any) {

    const errorObj: any = {};

    validationErrors.inner.forEach((err: any) => {
      errorObj[err.path] = err.message;
    });

    setErrors(errorObj);
  }
};


  return (
    <div>
      <h2>User Form</h2>
  
<label> Name:</label>
      <input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

{errors.name && <p style={{color:"red"}}>{errors.name}</p>}

<label> Age:</label>
      <input
  value={age}
  onChange={(e) => setAge(e.target.value)}
/>

{errors.age && <p style={{color:"red"}}>{errors.age}</p>}
<label> Status:</label>
     <input
  value={status}
  onChange={(e) => setStatus(e.target.value)}
/>

{errors.status && <p style={{color:"red"}}>{errors.status}</p>}
<label> Permanent Address:</label>
     <input
  value={address1}
  onChange={(e) => setAddress1(e.target.value)}
/>

{errors.address1 && <p style={{color:"red"}}>{errors.address1}</p>}
<label>Current Address</label>
      <input
  value={address2}
  onChange={(e) => setAddress2(e.target.value)}
/>

{errors.address2 && <p style={{color:"red"}}>{errors.address2}</p>}

      <button onClick={handleSubmit}>Add User</button>
    
    </div>
  );
};

export default FormPage;