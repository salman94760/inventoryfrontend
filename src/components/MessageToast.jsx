import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MessageToast({
	position = "top-right",
  	autoClose = 3000,
  	theme = "light"
	}) 
{
	return (
		<ToastContainer
      		position={position}
      		autoClose={autoClose}
      		hideProgressBar={false}
      		newestOnTop={false}
      		closeOnClick={false}
      		rtl={false}
      		pauseOnFocusLoss
      		draggable
      		pauseOnHover
      		theme={theme}
      		transition={Bounce}
    	/>
  	);
}