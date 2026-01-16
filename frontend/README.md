## driver calls

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginDriver = async ({phone, password}) => {
    const response = await API.post("/login",{phone, password});
    localStorage.setItem("token",response.data.data.user);
    return response.data;
};

export const registerDriver = async ({name, phone, password, carNumber}) =>{
    const response = await API.post("/register",{
        name,
        phone,
        password,
        carNumber
    })
    return response.data.data;
}

export const getDriverRides = async () => {
    const response = await API.get("/rides");
    return response.data.data;
};

export const goOnline = async () => {
    const response = await API.patch("/online");
    return response.data.data;
};

export const goOffline = async () => {
    const response = await API.patch("/offline");
    return response.data.data;
};

## ride calls
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

export const requestRide = async ({pickupLocation, dropLocation, pickupLat, pickupLng, dropLat, dropLng}) => {
    const response = await API.post("/request", {
        pickupLocation,
        dropLocation,
        pickupLat,
        pickupLng,
        dropLat,
        dropLng
    });
    return response.data;
}


## user calls

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

export const loginUser = async ({email,password}) => {
    const response = await API.post("/login",{email, password});
    localStorage.setItem("token",response.data.data.user);
    return response.data;
};

export const registerUser = async ({name, email, password,phone}) => {
    const response = await API.post("/register",{
        name,email,password,phone
    });
    return response.data.data.user;
};

export const getUserRides = async () => {
    const response = await API.get("/rides");
    return response;
};

export const requestRide = async ({pickupLocation, dropLocation, pickupLat, pickupLng, dropLat, dropLng}) => {
    const response = await API.post("/request", {
        pickupLocation,
        dropLocation,
        pickupLat,
        pickupLng,
        dropLat,
        dropLng
    });
    return response.data;
}

