import React, { useEffect, useState } from "react";
import MerchantHeader from "./MerchantHeader";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const MerchantProfile = () => {
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);

  const [merchant, setMerchant] = useState(null);
  const [addressId, setAddressId] = useState(null);
  const [address, setAddress] = useState(null);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
    setAddressId(localStorage.getItem("addressId"));
  }, []);

  // FETCH USER
  useEffect(() => {
    if (!userId) return;

    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:8080/api/public/users/${userId}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          }
        );
        setUser(res.data);
      } catch (err) {
        console.log("User fetch error:", err);
      }
      setLoading(false);
    };

    fetchUser();
  }, [userId]);

  // FETCH MERCHANT DETAILS
  useEffect(() => {
    if (!userId) return;

    const fetchMerchant = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/merchants/user/${userId}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          }
        );
        setMerchant(res.data);
      } catch (err) {
        console.log("No merchant profile found!");
      }
    };

    fetchMerchant();
  }, [userId]);

  // FETCH ADDRESS
  useEffect(() => {
    if (!addressId) return;

    const fetchAddress = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/public/addresses/${addressId}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          }
        );
        setAddress(res.data);
      } catch (err) {
        console.log("Address fetch error", err);
      }
    };

    fetchAddress();
  }, [addressId]);

  return (
    <div>
      <MerchantHeader />

      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "20px" }}>
          Merchant Profile
        </h2>

        {loading && <p>Loading...</p>}

        {/* USER PROFILE */}
        {user && (
          <div>
            <p><strong>User ID:</strong> {user.userId}</p>
            <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Mobile:</strong> {user.mobileNumber}</p>
          </div>
        )}

        <hr style={{ width: "40%", margin: "25px auto" }} />

        {/* MERCHANT DETAILS */}
        {merchant ? (
          <div>
            <h3>Business Details</h3>
            <p><strong>Business Name:</strong> {merchant.businessName}</p>
            <p><strong>Store URL:</strong> {merchant.storeUrl}</p>
            <p><strong>GST:</strong> {merchant.gstNumber}</p>
            <p><strong>PAN:</strong> {merchant.panNumber}</p>
            <p><strong>Status:</strong> {merchant.status}</p>

            <button
              onClick={() => navigate("/merchant/onboarding")}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                background: "black",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Edit Merchant Details
            </button>
          </div>
        ) : (
          <div>
            <h3>No Merchant Profile Found</h3>

            <button
              onClick={() => navigate("/merchant/onboarding")}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                background: "red",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Complete Merchant Onboarding
            </button>
          </div>
        )}

        <hr style={{ width: "40%", margin: "25px auto" }} />

        {/* ADDRESS */}
        {address && (
          <div>
            <h3>Address</h3>
            <p><strong>Street:</strong> {address.street}</p>
            <p><strong>City:</strong> {address.city}</p>
            <p><strong>State:</strong> {address.state}</p>
            <p><strong>Pincode:</strong> {address.zipCode}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MerchantProfile;
