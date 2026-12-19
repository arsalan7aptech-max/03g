import { useAuth } from "./context/AuthContext";


export const Dashboard = () => {
    const { user, logout } = useAuth();
  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Welcome to the Dashboard</h2>
            <hr className="w-50 mx-auto" />
            <div className="text-center">
                <h6 className="text-primary">
                    Username: {user?.username}
                </h6>
                <button className="btn btn-danger w-25" onClick={logout}>
                    Logout
                </button>
            </div>
        </div>
    </>
  )
}

export default Dashboard