import React, {useEffect, useState, useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import { getDriverRides,goOffline,goOnline } from "../api/driverApi";

export default function DriverDashboard() {
    const {user,logout} = useContext(AuthContext);
    const [rides,setRides] = useState([]);
    const [online,setOnline] = useState(false);

    useEffect(() => {
        const fetchRides = async () => {
            const fetchRides = async () => {
                const data = await getDriverRides(user);
                setRides(data);
            };
            fetchRides();
        }
    },[user]);

    const toggleOnline = async () => {
        if(online) {
            await goOffline(user);
            setOnline(false);
        }else {
            await goOnline(user);
            setOnline(true);
        }
    }

    return (
        <div>
            <h2>Driver Dashboard</h2>
            <button onClick={logout}>logout</button>
            <button onClick={toggleOnline}>{online?"Go Offline":"Go Online"}</button>
            <ul>
                {rides.map((ride) => (
                    <li key={ride.id}>
                        {ride.pickupLocation} {ride.dropLocation} | Status: {ride.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}