import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css"; // REQUIRED
import { requestRide } from "../api/rideApi";

export default function UserDashboard() {
  const mapContainer = useRef(null);
  const map = useRef(null);

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);

  const GEOAPIFY_KEY = "1bd2aef632294494a0d088af16bbaf05"; // ADD YOUR KEY HERE

  // ------------------------------
  // Search Location - Free API
  // ------------------------------
  const searchLocation = async (query) => {
    if (!query) return null;

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
    );

    const data = await response.json();
    if (!data[0]) return null;

    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };
  };

  // ------------------------------
  // Draw Route Between Points
  // ------------------------------
  const drawRoute = async (start, end) => {
    if (!start || !end) return;

    const response = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`
    );

    const data = await response.json();
    const route = data.routes?.[0];

    if (!route) {
      console.error("Route not found");
      return;
    }

    const coords = route.geometry.coordinates;

    // Remove previous route
    if (map.current.getSource("route")) {
      map.current.removeLayer("route");
      map.current.removeSource("route");
    }

    // Add new route
    map.current.addSource("route", {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: coords,
        },
      },
    });

    map.current.addLayer({
      id: "route",
      type: "line",
      source: "route",
      paint: {
        "line-color": "#2563eb",
        "line-width": 6,
      },
    });

    // Clear old markers
    document.querySelectorAll(".map-marker").forEach((m) => m.remove());

    // Pickup Marker
    new maplibregl.Marker({ color: "green" })
      .setLngLat([start.lng, start.lat])
      .addTo(map.current);

    // Drop Marker
    new maplibregl.Marker({ color: "red" })
      .setLngLat([end.lng, end.lat])
      .addTo(map.current);

    // Fit to route
    const bounds = new maplibregl.LngLatBounds();
    coords.forEach(([lng, lat]) => bounds.extend([lng, lat]));

    map.current.fitBounds(bounds, {
      padding: 100,
      maxZoom: 15,
      duration: 1000,
    });
  };

  // ------------------------------
  // Initialize MAP
  // ------------------------------
  useEffect(() => {
    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${GEOAPIFY_KEY}`,
      center: [77.2167, 28.6448], // Delhi
      zoom: 11,
    });
  }, []);

  // Draw route when coordinates update
  useEffect(() => {
    if (pickupCoords && dropCoords) {
      drawRoute(pickupCoords, dropCoords);
    }
  }, [pickupCoords, dropCoords]);

  // ------------------------------
  // HANDLE BOOK RIDE
  // ------------------------------
  const handleBookRide = async () => {
    if (!pickup || !drop) return alert("Enter pickup & drop locations");

    const pickupData = await searchLocation(pickup);
    const dropData = await searchLocation(drop);

    if (!pickupData || !dropData) {
      return alert("Invalid location entered");
    }

    setPickupCoords(pickupData);
    setDropCoords(dropData);

    const rideData = {
      pickupLocation: pickup,
      dropLocation: drop,
      pickupLat: pickupData.lat,
      pickupLng: pickupData.lng,
      dropLat: dropData.lat,
      dropLng: dropData.lng,
    };

    try {
      const res = await requestRide(rideData);
      alert(res.message || "Ride Requested Successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to request ride");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Book Your Ride</h2>

          <input
            type="text"
            placeholder="Enter Pickup Location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />

          <input
            type="text"
            placeholder="Enter Drop Location"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />

          <button
            onClick={handleBookRide}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Book Ride
          </button>
        </div>

        {/* MAP */}
        <div
          ref={mapContainer}
          className="w-full h-[500px] rounded-xl shadow-lg border"
        ></div>

      </div>
    </div>
  );
}
