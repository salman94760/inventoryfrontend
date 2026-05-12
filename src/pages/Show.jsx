import {useState,useEffect,useContext,useRef} from 'react';
import {Link} from 'react-router-dom';
import {AppContext} from '../context/Context';

export default () =>{
  const fromdate                    = useRef();
  const todate                      = useRef();
  const searchRef           = useRef();
  const unitRef             = useRef();
  const daysRef             = useRef();
  const limit                       = 5;
  const [page, setPage]             = useState(1);
  const [data,setData]              = useState([]);
  const [data1,setData1]            = useState([]);
  const [total, setTotal]           = useState(10);
  const [searchText,setSearchText]  = useState('');

  const {state,fetchItems,deleteMaterial,staticImage,url,StatusMessage,toast,SearchFilter} = useContext(AppContext);

  useEffect(()=>{fetchItems(page);},[]);

  useEffect(() => {
    if (state?.data) {
      setData(state.data?.data || []);
      setData1(state.data?.data || []);
      setTotal(state.data?.total || 0);
    }
  }, [state.data]);

  const resetFields = () => {
    searchRef.current.value = "";
    unitRef.current.value = "";
    daysRef.current.value = "";
    fromdate.current.value = "";
    todate.current.value = "";
  };

  const totalPages = Math.ceil(total / limit);

  const searchItem = (e) => {
    const searchtext = e.target.value.toLowerCase();
    if(searchtext == ""){
      setData(data1);
    }else{
      fetchItems(page,{searchtext:searchtext});
    }
  }

  const searchUnit = (e) =>{
    const unit = e.target.value;
    fetchItems(page,{unit:unit});
  }

  const searchDays = (e) =>{
    const days = e.target.value;
    fetchItems(page,{days:days});
  }

  const filterMaterial = () => {
    const from = fromdate.current.value;
    const to = todate.current.value;  
    if(!from){
      toast.warning(StatusMessage.fromdate);
      return;
    }
    if(!to){
      toast.warning(StatusMessage.todate);
      return;
    }
    fetchItems(page,{from,to});
  }

  return (
  <>
  <div className="container">
    <div className="card shadow-sm border-0 mb-3">
      <SearchFilter 
        searchRef={searchRef}
        unitRef={unitRef}
        daysRef={daysRef}
        fromdate={fromdate}
        todate={todate}
        searchItem={searchItem}
        searchUnit={searchUnit}
        searchDays={searchDays}
        filterMaterial={filterMaterial}
        resetFields={resetFields}
      />
    </div>
  </div>

  <div className="card shadow-lg border-0 rounded-4">
    <div className="card-body p-0">
      <table className="table table-hover mb-0 align-middle table-striped">
        <thead className="table-dark text-center">
          <tr>
            <th>Sr no.</th>
            <th>Image</th>
            <th>Item Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {data.length === 0 ?
          (
            <tr>
              <td colSpan="100%">No Data Found</td>
            </tr>
          ) : 

          (
            data && data.map((item, index) => (
              <tr key={item._id}>
                <td>{index+1}</td>
                <td>
                  <img src={item.image ? url+'/uploads/'+item.image :staticImage} alt=""
                      className="rounded" style={{ width: "50px", height: "50px", objectFit: "cover" }}/>
                </td>
                <td className="fw-semibold">{item.name.toUpperCase()}</td>
                <td className="text-success fw-bold">₹ {item.price}</td>
                <td className="text-success fw-bold">{item.qty}</td>
                <td>
                  <span className="badge bg-info text-dark px-3 py-2">{item.unit}</span>
                </td>
                <td>
                  <Link to={`/dashboard/items/edit/${item._id}`}><button className="btn btn-sm btn-outline-primary me-2">✏</button></Link>
                  <button onClick={() => {
                    if (window.confirm("Are you sure?")) {
                      deleteMaterial(item._id);
                    }
                  }} className="btn btn-sm btn-outline-danger me-2">🗑</button>
                  <Link to={`/dashboard/items/view/${item._id}`}><button className="btn btn-sm btn-outline-success"> 👁 </button></Link>
                </td>
              </tr>
              )))}
        </tbody>
      </table>
    </div>
  </div>

  <div className="d-flex justify-content-between align-items-center mt-4">
    <div className="text-muted">
      Showing {(page - 1) * limit + 1} to {Math.min(data.length, total)} of {total} entries
    </div>

    <nav>
      <ul className="pagination mb-0">
        <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => setPage(page - 1)}> « </button>
        </li>

        {[...Array(totalPages)].map((_, i) => (
          <li key={i} className={`page-item ${page === i + 1 ? "active" : ""}`}>
            <button className="page-link" onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => setPage(page + 1)}> » </button>
        </li>
      </ul>
    </nav>
  </div>
  </>
  );
}