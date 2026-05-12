import { useState, useEffect,useContext } from "react";
import Label from "../components/Label";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

import {AppContext} from '../context/Context';
export default function CreatePage() {
  const {addMaterial,StatusMessage,toast,Loading,loader,setLoader} = useContext(AppContext);
  const navigate = useNavigate();

  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    itemname: "",
    price: "",
    qty: "",
    unit: "",
    image: null,
  });

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // 👉 Image upload
    if (name === "image") {
      const file = files[0];

      if (file) {
        // validation
        if (!file.type.startsWith("image/")) {
          alert("Only image allowed");
          return;
        }

        setForm({ ...form, image: file });

        // preview
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();


    if(!form.itemname){
      toast.warning(StatusMessage.itemName);
      return;
    }

    if(!form.price){
      toast.warning(StatusMessage.price);
      return;
    }

    if(!form.qty){
      toast.warning(StatusMessage.qty);
      return;
    }

    if(!form.unit){
      toast.warning(StatusMessage.unit);
      return;
    }

    const formData = new FormData();

    formData.append("name", form.itemname);
    formData.append("price", form.price);
    formData.append("qty", form.qty);
    formData.append("unit", form.unit);
    formData.append("image", form.image);

    await addMaterial(formData);

  };


  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="container mt-5">
     
        <h3 className="fw-bold text-start p-4">Add item</h3>

      {/* Card */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-4">

          <form onSubmit={handleSubmit}>
            <div className="row">

              {/* Item Name */}
              <div className="col-md-6 mb-3">
                <Label labelName="Item Name" />
                <input
                  value={form.itemname}
                  onChange={handleChange}
                  name="itemname"
                  type="text"
                  className="form-control"
                  placeholder="Enter item name"
                />
              </div>

              {/* Price */}
              <div className="col-md-6 mb-3">
                <Label labelName="Price" />
                <input
                  value={form.price}
                  onChange={handleChange}
                  name="price"
                  type="number"
                  className="form-control"
                  placeholder="Enter price"
                />
              </div>

              {/* Quantity */}
              <div className="col-md-6 mb-3">
                <Label labelName="Quantity" />
                <input
                  value={form.qty}
                  onChange={handleChange}
                  name="qty"
                  type="number"
                  className="form-control"
                  placeholder="Enter quantity"
                />
              </div>

              {/* Unit */}
              <div className="col-md-6 mb-3">
                <Label labelName="Unit" />
                <select
                  value={form.unit}
                  onChange={handleChange}
                  name="unit"
                  className="form-select"
                >
                  <option value="">Select unit</option>
                  <option value="KG">KG</option>
                  <option value="PCS">PCS</option>
                  <option value="Dozen">Dozen</option>
                </select>
              </div>

              {/* Image Upload */}
              <div className="col-md-6 mb-3">
                <Label labelName="Upload Image" />
                <input
                  onChange={handleChange}
                  name="image"
                  type="file"
                  accept="image/*"
                  className="form-control"
                />
              </div>

              {/* Preview */}
              {preview && (
                <div className="col-md-6 mb-3 text-center">
                  <img
                    src={preview}
                    alt="preview"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      border: "1px solid #ddd"
                    }}
                  />
                </div>
              )}

            </div>

            {/* Submit */}
            <div className="d-flex justify-content-between mt-4">
               {loader ? <Loading /> : (<button className="buttoncolor btn btn-primary px-4 ">
                Save Item
              </button>) }



              
              
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}