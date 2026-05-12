const DashboardItems = ({textClass,text,textValue})=>{
	return (
		<div className="col-md-3">
          <div className="card shadow-sm border-0 text-center p-3">
            <h6 className="text-muted">{text}</h6>
            <h3 className={`fw-bold ${textClass}`}>{textValue}</h3>
          </div>
        </div>
	);
}

export default DashboardItems;