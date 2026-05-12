import {useState,useEffect,useContext} from 'react';
import {Link,useParams} from 'react-router-dom';
import {AppContext} from '.././context/Context';

export default () => {
	const [singleData,setSingleData] = useState([]);
	const {fetchSingleItem,state} = useContext(AppContext);
	const { id } = useParams();

	useEffect(()=>{fetchSingleItem(id);},[]);
	useEffect(() => {
		if (state?.data) {
			setSingleData(state.data);
		}
	}, [state.data]);

	return (
  		<div className="container mt-5">
  			<div className="view-card p-4">
  				{singleData.length === 0 ? ("no data found") : (
  					<div className="row align-items-center">
  					<div className="col-md-5 text-center">
  						<img src={singleData.image?singleData.image:'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'} alt="" className="item-img" />
  					</div>

  					<div className="col-md-7">
  						<h2 className="item-title mb-3">{singleData?.name.toUpperCase()}</h2>
  						<p className="item-price">₹ {singleData.price} / {singleData.unit}</p>

  						<div className="mb-3">
  							Total: &nbsp;
  							<span className="badge bg-info text-dark px-3 py-2">{singleData.qty} {singleData.unit}</span>
  						</div>

  						<p className="text-muted mb-4">Created: {new Date(singleData.created_at).toLocaleDateString()}</p>

  						<div className="d-flex gap-3">
  							<Link to={`/dashboard/items/edit/${singleData._id}`}>
  								<button className="btn btn-primary px-4">✏ Edit</button>
  							</Link>
  							<Link to="/dashboard/items">
  								<button className="btn btn-outline-secondary px-4">⬅ Back</button>
  							</Link>
  						</div>
  					</div>
  				</div>

  				)}
  				
  			</div>
  		</div>
  	);
}