import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container">
                    <Link to="/">
                    <a className="navbar-brand">E-Store</a>
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to="/">
                                <a className="nav-link active" aria-current="page" href="#">Home</a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/create">
                                    <a className="nav-link">Add Students</a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/read">
                                <a className="nav-link">Student List</a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/addproduct">
                                <a className="nav-link">Add Product</a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/getproduct">
                                <a className="nav-link">Product List</a>
                                </Link>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Dropdown
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Action</a></li>
                                    <li><a className="dropdown-item" href="#">Another action</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                                </ul>
                            </li>
                        <li className="nav-item">
                                <Link to="/login">
                                <a className="nav-link">Login</a>
                                </Link>
                        </li>
                        <li className="nav-item">
                                <Link to="/signup">
                                <a className="nav-link">SignUp</a>
                                </Link>
                        </li>
                        </ul>
                        {/* <form className="d-flex" role="search">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form> */}
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar