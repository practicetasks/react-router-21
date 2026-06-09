import {Route, Routes} from "react-router";
import "./App.css";
import LoginPage from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import AboutProducts from "./pages/AboutProducts";
import AboutUsers from "./pages/AboutUsers";
import AboutDefault from "./pages/AboutDefault";
import UserList from "./pages/UserList";
import UserSinglePage from "./pages/UserSinglePage";

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/about" element={<About />}>
                    <Route index element={<AboutDefault />}/>
                    <Route path="products" element={<AboutProducts />}/>
                    <Route path="users" element={<AboutUsers />}/>
                </Route>
                <Route path="/users" element={<UserList/>}/>
                <Route path="/users/:id" element={<UserSinglePage/>}/>

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}