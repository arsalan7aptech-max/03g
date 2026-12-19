import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify";

export const UpdateProduct = () => {

    const { id } = useParams();
    const nav = useNavigate();
    const [Name,setName] = useState("");
    const [Price,setPrice] = useState("");
    const [OldImage,setOldImage] = useState("");
    const [NewImage,setNewImage] = useState(null);

    useEffect(()=>{

        const fetchProductbyId = async ()=>{
            const response = await axios.get(`http://localhost:3000/api/product/${id}`)
            setName(response.data.name);
            setPrice(response.data.price);
            setOldImage(response.data.image);
        }

        fetchProductbyId();
    },[id])

    const formHandle = async (e)=>{
        e.preventDefault()

        const formData = new FormData();
        formData.append("name", Name);
        formData.append("price", Price);
        if(NewImage){
            formData.append("image", NewImage);
        }
        const updateproduct = await axios.put(`http://localhost:3000/api/product/${id}`,formData)

        toast.success("Product Update Successfully")
        nav('/getproduct')
    }

  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Update Product</h2>
            <hr className="w-50 mx-auto" />
            <div className="w-50 mx-auto bg-dark text-light p-5 rounded">
                <form onSubmit={formHandle}>
                    <div className="mb-4">
                        <label>Product Name</label>
                        <input type="text" className="form-control" value={Name} 
                        onChange={(e)=> setName(e.target.value)} />
                    </div>
                    <div className="mb-4">
                        <label>Product Price</label>
                        <input type="text" className="form-control" value={Price} 
                        onChange={(e)=> setPrice(e.target.value)} />
                    </div>
                    <div className="mb-4">
                        <label>Product Image</label>
                        <input type="file" className="form-control" 
                        onChange={(e)=> setNewImage(e.target.files[0])} />
                    </div>

                    <div className="mb-3 mx-auto text-center">
                        <img src={`http://localhost:3000/uploads/${OldImage}`} alt="picture" style={{width: "120px"}} />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-warning w-50">
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default UpdateProduct