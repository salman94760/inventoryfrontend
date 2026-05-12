import { useState,useContext } from "react";
import {useNavigate} from 'react-router-dom';
import {AppContext} from '../../context/Context';


export default function RegisterPage() {
	const navigate                     = useNavigate();
  const {registerUser,StatusMessage,toast} = useContext(AppContext);
  const [data, setData]              = useState({name: "",email: "",password: "",confirmPassword: "",type:"admin"});
  
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();

    let {name,email,password,confirmPassword} = data;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    name  = name.trim();
    email = email.trim();

    if(!name){
      toast.warning(StatusMessage.name);
      return;
    }

    if(name.length < 3){
      toast.warning(StatusMessage.namelength);
      return;
    }

    if(!email){
      toast.warning(StatusMessage.email);
      return;
    }

    if (!emailRegex.test(email)) {
      toast.warning(StatusMessage.emailformat);
      return;
    }

    if(!password){
      toast.warning(StatusMessage.password);
      return;
    }

    if(password.length < 6){
      toast.warning(StatusMessage.passwordlength);
      return; 
    }

    if (data.password !== data.confirmPassword) {
      toast.warning(StatusMessage.passwordmatch);
      return;
    }

    const res = await registerUser(data);
    if (res.success) {
      setData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        type: "admin"
      });
      navigate('/login');
    }
  }

    return (
    <div className="container-fluid vh-100">

      <div className="row h-100">

        {/* LEFT SIDE IMAGE */}
        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light">
          <div className="text-center p-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              alt="shopping"
              style={{ width: "300px" }}
            />
            <h2 className="mt-4 fw-bold">Join Us</h2>
            <p className="text-muted">
              Create your account to manage inventory easily
            </p>
          </div>
        </div>

        {/* RIGHT SIDE REGISTER FORM */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div style={{ width: "75%", maxWidth: "400px" }}>

            <h2 className="mb-4 fw-bold">Register</h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter name"
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Password *</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm password"
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-success w-100 mt-3">
                Register
              </button>

            </form>

            <div className="d-grid gap-3 mt-4">

  {/* Google */}
  <button
    type="button"
    className="btn btn-danger d-flex align-items-center justify-content-center gap-2"
  >
    <i className="bi bi-google"></i>
    Sign in with Google
  </button>

  {/* Facebook */}
  <button
    type="button"
    className="btn btn-primary d-flex align-items-center justify-content-center gap-2"
  >
    <i className="bi bi-facebook"></i>
    Sign in with Facebook
  </button>

  {/* GitHub */}
  <button
    type="button"
    className="btn btn-dark d-flex align-items-center justify-content-center gap-2"
  >
    <i className="bi bi-github"></i>
    Sign in with GitHub
  </button>

</div>

            <p className="mt-3 text-center">
              Already have an account?{" "}
              <span className="text-primary" style={{ cursor: "pointer" }}>
                Login
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}