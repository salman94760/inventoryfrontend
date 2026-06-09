import { useEffect,useState,useRef,useContext } from "react";
import {AppContext} from '../../context/Context';
import DashboardItems from '../../components/DashboardItems';

export default function Reports() {
  const {fetchItems,SearchFilter,state,getDashboardData,downloadPDF,downloadExcel} = useContext(AppContext);
  const [data,setData] = useState([]);
  
  useEffect(() => {
    getDashboardData();
  }, []);
  
  useEffect(() => {
    if (state?.data) {
      setData(state?.data || []);
    }
  }, [state.data]);

  const [page, setPage]     = useState(1);
  const [search, setSearch] = useState("");
  const [unit, setUnit]     = useState("");
  const fromdate            = useRef("");
  const todate              = useRef("");
  const searchRef           = useRef();
  const unitRef             = useRef();
  const daysRef             = useRef();

  const resetFields = () => {
    searchRef.current.value = "";
    unitRef.current.value   = "";
    daysRef.current.value   = "";
    fromdate.current.value  = "";
    todate.current.value    = "";
  };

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
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">📄 Reports</h3>
        <div>
          <button onClick={()=>downloadPDF(data.lowStockItems)}
          style={{ cursor: "pointer" }} className="btn btn-danger me-2">📄 PDF</button>
          <button onClick={()=>downloadExcel(data.lowStockItems)}
          style={{ cursor: "pointer" }} className="btn btn-success">📊 Excel</button>
        </div>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-3">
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

      <div className="row mb-4">
        <DashboardItems textClass="text-primary" text="Total Items" textValue={data.totalItems}/>
        <DashboardItems textClass="text-success" text="Total Quantity" textValue={data.totalQty}/>
        <DashboardItems textClass="text-warning" text="Stock Value" textValue={`₹ ${data.totalPrice}`}/>
        <DashboardItems textClass="text-danger" text="Low Stock" textValue={`${data.totalLowStock} Items`}/>
      </div>

      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-0">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-dark text-center">
              <tr>
                <th>Sr no</th>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="text-center">
              {data.lowStockItems && data.lowStockItems.map((item,index)=> {
                const status = (item.qty < 10) ? (<span className="badge bg-danger">Low</span>) : (item.qty >= 30) ? (<span className="badge bg-success">High</span>) : (<span className="badge bg-info">Normal</span>);
                return (
                  <tr key={index}>
                    <td>{index+1}</td>
                    <td>{item.name.toUpperCase()}</td>
                    <td>₹ {item.price}</td>
                    <td>{item.qty}</td>
                    <td>{item.unit}</td>
                    <td>
                      {status}
                    </td>
                  </tr>
                );
              }
                

              )}
             
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}