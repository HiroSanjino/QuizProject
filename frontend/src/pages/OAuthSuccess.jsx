import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OAuthSuccess() {

    const navigate = useNavigate();

    useEffect(() => {

        const params = new URLSearchParams(window.location.search);

        console.log("URL:", window.location.href);
        console.log("Name:", params.get("name"));
        console.log("Email:", params.get("email"));

        const user = {
            username: params.get("name"),
            email: params.get("email"),
        };

        console.log("User:", user);

        localStorage.setItem("user", JSON.stringify(user));

        console.log("Saved:", localStorage.getItem("user"));

        navigate("/quiz");

    }, [navigate]);

    return <h2>Signing in...</h2>;
}