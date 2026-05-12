import { useEffect, useState, useContext } from "react";
import {AppContext} from '../../context/Context';
import BarChart from "../../utils/BarChart";
import PieChart from "../../utils/PieChart";
import DashboardItems from '../../components/DashboardItems';
import api from "../../api/axios";

export default function DashboardHome() {
  const {state,getDashboardData} = useContext(AppContext);
  const [data,setData]              = useState([]);
  useEffect(() => {
    getDashboardData();
  }, []);
  useEffect(() => {
    if (state?.data) {
      setData(state?.data || []);
    }
  }, [state.data]);
  return (
    <>
    <div className="container mt-5">
      <div className="row g-4">
        <DashboardItems textClass="text-primary" text="Total Items" textValue={data.totalItems}/>
        <DashboardItems textClass="text-success" text="Stock Quantity" textValue={data.totalQty}/>
    		<DashboardItems textClass="text-dark" text="High selling items" textValue={data.highSellingItemsCount}/>
    		<DashboardItems textClass="text-danger" text="Low selling items" textValue={data.lowSellingItemsCount}/>
    	</div>

      {
        data.stockItems && <div className="row mt-4">
          <div className="col-md-6">
            <BarChart color="d" text="Stock items" data={data.stockItems} />
          </div>

         {/* <div className="col-md-6">
            <BarChart color="d" text="Low Stock items" data={data.lowStockItems} />
          </div>*/}

          <div className="col-md-6">
            <BarChart color="d" text="High selling items" data={data.highSellingItems} />
          </div>

          <div className="col-md-6">
            <BarChart color="d" text="Low selling items" data={data.lowSellingItems} />
          </div>
          {/*<div className="col-md-6">
            <PieChart data={data.Items} />
          </div>*/}
        </div>
      }
    </div>
    </>
  );
}