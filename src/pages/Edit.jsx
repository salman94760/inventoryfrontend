import { useState, useEffect, useContext } from "react";
import Label from "../components/Label";
import { Link, useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/Context";
import api from "../api/axios";

export default function EditPage() {
  const { state,url,fetchSingleItem,updateMaterial,StatusMessage,toast } = useContext(AppContext);
  const { id }                = useParams();
  const navigate              = useNavigate();
  const [preview, setPreview] = useState("");
  const [singleData,setSingleData] = useState([]);
  
  useEffect(()=>{fetchSingleItem(id);},[]);
  useEffect(() => {
    if (state?.data) {
      setSingleData(state.data);
    }
  }, [state.data]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];

      if (file) {
        if (!file.type.startsWith("image/")) {
          toast.error("Only image allowed")
          return;
        }

        setSingleData({ ...singleData, image: file });
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
      }
    } else {
      setSingleData({ ...singleData, [name]: value });
    }
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!singleData.name){
      toast.warning(StatusMessage.itemName);
      return;
    }

    if(!singleData.price){
      toast.warning(StatusMessage.price);
      return;
    }

    if(!singleData.qty){
      toast.warning(StatusMessage.qty);
      return;
    }

    if(!singleData.unit){
      toast.warning(StatusMessage.unit);
      return;
    }

    const formData = new FormData();

    formData.append("name", singleData.name);
    formData.append("price", singleData.price);
    formData.append("qty", singleData.qty);
    formData.append("unit", singleData.unit);

    if (singleData.image instanceof File) {
      formData.append("image", singleData.image);
    }

    await updateMaterial(id,formData);
  };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Update Item</h3>
      </div>

      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-4">
        
        {singleData.length === 0 ? ("") : (
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <Label labelName="Item Name" />
                <input value={singleData.name} onChange={handleChange} name="name" type="text" className="form-control"/>
              </div>

              <div className="col-md-6 mb-3">
                <Label labelName="Price" />
                <input value={singleData.price} onChange={handleChange} name="price" type="number" className="form-control"/>
              </div>

              <div className="col-md-6 mb-3">
                <Label labelName="Quantity" />
                <input value={singleData.qty} onChange={handleChange} name="qty" type="number" className="form-control"/>
              </div>

              <div className="col-md-6 mb-3">
                <Label labelName="Unit" />
                <select value={singleData.unit} onChange={handleChange} name="unit" className="form-select">
                  <option value="">Select unit</option>
                  <option value="KG">KG</option>
                  <option value="PCS">PCS</option>
                  <option value="Dozen">Dozen</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <Label labelName="Upload Image" />
                <input onChange={handleChange} name="image" type="file" accept="image/*" className="form-control" />
              </div>

              <div className="col-md-6 mb-3 text-center">
                {
                  preview ? 
                  (
                    <img src={preview} alt="preview" style={{width: "120px",height: "120px",objectFit: "cover",borderRadius: "10px"}}/>
                  ) : singleData.image && 
                  
                  (
                    <img src={`${url}/uploads/${singleData.image}`} alt="old" style={{width: "120px",height: "120px",objectFit: "cover",borderRadius: "10px"}}/>
                  )
                }
              </div>
            </div>

            <div className="mt-4 text-start">
              <button className="btn btn-primary px-4">Update Item</button>
            </div>
          </form>
          )}
        </div>
      </div>
    </div>
  );
}