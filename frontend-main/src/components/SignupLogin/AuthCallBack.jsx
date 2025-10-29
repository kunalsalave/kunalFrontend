import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchUserInfo } from "../../redux/actions/authActions";
import authAPI from "../../services/auth";

const AuthCallbackPage = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	useEffect(() => {
		const finishLogin = async () => {
			try {
				console.log("Came to AuthCallbackPage with location:", location);

				const result = await authAPI.getUserInfo();
				console.log("Result from fetchUserInfo:", result);
				if (result.success) {
					console.log("Result success:", result);
					const params = new URLSearchParams(location.search);
					const redirectTo = params.get("to") || "/Home";
					setTimeout(() => {
						navigate(redirectTo);
					}, 1500); 
				} else {
					navigate("/signin?error=login_failed");
				}
			} catch (err) {
				console.error("Auth callback error:", err);
				navigate("/signin?error=auth_error");
			}
		};

		finishLogin();
	}, [dispatch, navigate, location, location.search]);

	return <p>Finishing login... Redirecting soon.</p>;
};

export default AuthCallbackPage;
