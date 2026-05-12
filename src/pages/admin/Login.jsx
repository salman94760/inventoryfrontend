import { useState,useContext,useEffect } from "react";
import {useNavigate,Link} from 'react-router-dom';
import {AppContext} from '../../context/Context';

export default function LoginPage() {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, []);
  
  const navigate                    = useNavigate();
  const {login,StatusMessage,toast,Loading,loader,setLoader} = useContext(AppContext);
  const [data, setData]             = useState({ email: "", password: "" });
  const emailRegex                  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);
    const {email,password} = data;

    if(!email){
      toast.warning(StatusMessage.email);
      return;
    }

    if (!emailRegex.test(email)){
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

    const res = await login(data);
    if(res.success){
      setData({ email: "", password: "" });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);
      localStorage.setItem("userName", res.data.user.name);
      navigate('/dashboard');
    } 


  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light">
          <div className="text-center p-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
              alt="shopping"
              style={{ width: "300px" }}
            />
            <h2 className="mt-4 fw-bold">Inventory Management</h2>
            <p className="text-muted">
              Manage your items easily and efficiently
            </p>
          </div>
        </div>

       
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div className="w-75">

            <h2 className="mb-4 fw-bold">Login</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  onChange={handleChange}
                />
              </div>
            
              {loader ? <Loading /> : (<button className="btn btn-primary w-100 mt-3">
                Login
              </button>) }

              
            </form>




<div className="mt-4">

  {/* Divider */}
  <div className="d-flex align-items-center my-4">
    <hr className="flex-grow-1" />
    <span className="px-3 text-muted">OR</span>
    <hr className="flex-grow-1" />
  </div>

  {/* Google */}
  <button
    type="button"
    className="btn w-100 border rounded-3 py-2 mb-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
    style={{ background: "#fff" }}
  >
    <i className="bi bi-google text-danger"></i>

    <span className="fw-semibold text-dark">
      Continue with Google
    </span>
  </button>

  {/* Facebook */}
  <button
    type="button"
    className="btn w-100 border rounded-3 py-2 mb-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
    style={{ background: "#1877F2", color: "#fff" }}
  >
    <i className="bi bi-facebook"></i>

    <span className="fw-semibold">
      Continue with Facebook
    </span>
  </button>

  {/* GitHub */}
  <button
    type="button"
    className="btn w-100 border rounded-3 py-2 d-flex align-items-center justify-content-center gap-2 shadow-sm"
    style={{ background: "#24292e", color: "#fff" }}
  >
    <i className="bi bi-github"></i>

    <span className="fw-semibold">
      Continue with GitHub
    </span>
  </button>

</div>
<p className="mt-4 text-center text-muted">

  Don’t have an account?

  <Link
    to="/register"
    className="fw-semibold text-decoration-none ms-2"
    style={{ color: "#0d6efd" }}
  >
    Create Account
  </Link>

</p>

         

          </div>
        </div>

      </div>
    </div>
  );
}