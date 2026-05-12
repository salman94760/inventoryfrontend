const SearchFilter = ({searchRef,unitRef,daysRef,fromdate,todate,searchItem,searchUnit,searchDays,filterMaterial,resetFields}) =>{
	return (
	<div className="card shadow-sm border-0 mb-3">
		<div className="card-body p-3">
       		<div className="row g-2 align-items-center">
          		<div className="col-md-2">
            		<input ref={searchRef} onKeyUp={searchItem} type="text" className="form-control" placeholder="🔍 Search item..." />
          		</div>

          		<div className="col-md-2">
            		<select ref={unitRef} onChange={searchUnit} className="form-select">
              			<option value="">All Units</option>
              			<option value="KG">KG</option>
              			<option value="PCS">PCS</option>
              			<option value="Dozen">Dozen</option>
            		</select>
          		</div>

          		<div className="col-md-2">
            		<select ref={daysRef} onChange={searchDays} className="form-select">
              			<option value="">All Time</option>
              			<option value="1">Today</option>
              			<option value="7">Last 7 Days</option>
              			<option value="15">Last 15 Days</option>
              			<option value="30">Last 30 Days</option>
            		</select>
          		</div>

          		<div className="col-md-4 d-flex gap-2">
            		<input type="date" ref={fromdate} className="form-control" />
            		<input type="date" ref={todate} className="form-control" />
          		</div> 

          		<div className="col-md-1">
            		<button onClick={filterMaterial} className="btn btn-primary">Filter</button>
          		</div>

          		<div className="col-md-1">
            		<button onClick={resetFields} className="btn btn-outline-secondary">Reset</button>
          		</div>
          	</div>
        </div>
    </div>
	);
}

export default SearchFilter;