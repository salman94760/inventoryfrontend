import {NavLink} from 'react-router-dom';
export default ({url,text}) =>{
	return (
		<li className="nav-item mb-2">
			<NavLink to={url} end className={({ isActive }) => `nav-link ${isActive ? "active-link activesidebar" : "text-white"}`}>
				{text}
			</NavLink>
		</li>
	);
}