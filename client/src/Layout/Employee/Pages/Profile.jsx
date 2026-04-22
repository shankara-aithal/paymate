import { Avatar, Box, Container } from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import PageBanner from "../Components/PageBanner";
import { Employee } from "../Context/EmployeeContext";
import moment from "moment";

export default function Profile() {
  const { user, host, UpdateUserProfile } = useContext(Employee);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [profileData, setProfileData] = useState({});
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (user) {
      const updatedProfile = {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        profilePicture: user.profile || "",
        role: user.role || "",
        status: user.status || "",
        addedBy: user.addedBy || "",
        createdAt: user.createdAt || "",
        updatedAt: user.updatedAt || "",
      };
      setProfileData(updatedProfile);
      setFormData({ ...updatedProfile, password: "" });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
      setFormData((prev) => ({
        ...prev,
        profilePicture: file,
      }));
    }
  };

  const handleSave = () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    if (formData.password?.trim()) {
      data.append("password", formData.password);
    }
    if (formData.profilePicture && formData.profilePicture instanceof File) {
      data.append("profile", formData.profilePicture);
    }

    UpdateUserProfile(data);
    setProfileData({ ...formData });
    setIsEditing(false);
    setPreviewImage(null);
  };

  const handleCancel = () => {
    setFormData({ ...profileData, password: "" });
    setPreviewImage(null);
    setIsEditing(false);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "#f44336";
      case "employee":
        return "#2196f3";
      case "customer":
        return "#4caf50";
      default:
        return "#666";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "#4caf50";
      case "Blocked":
        return "#ff9800";
      case "Deleted":
        return "#f44336";
      default:
        return "#666";
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    backgroundColor: "white",
  };

  const inputFocusStyle = {
    borderColor: "#1976d2",
  };

  return (
    <Box sx={{ minHeight: "91vh" }}>
      <Box sx={{ backgroundColor: "white", py: 3 }}>
        <Container maxWidth="xl">
          <PageBanner
            firstTitle="Home"
            secondTitle="Profile"
            secondTitleLink="/employee/profile"
          />
        </Container>
      </Box>
      <Box sx={{ py: 3 }}>
        <Container maxWidth="xl">
          <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
            <div style={{ margin: "0 auto" }}>
              {/* Profile Card */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "32px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  border: "1px solid #e0e0e0",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    // backgroundColor: "red",
                  }}
                >
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      style={{
                        backgroundColor: "#1976d2",
                        color: "white",
                        border: "none",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Edit Profile
                    </button>
                  ) : (
                    <div style={{ display: "flex", gap: "12px" }}>
                      <button
                        onClick={handleSave}
                        style={{
                          backgroundColor: "#4caf50",
                          color: "white",
                          border: "none",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        style={{
                          backgroundColor: "#f44336",
                          color: "white",
                          border: "none",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginBottom: "32px",
                  }}
                >
                  <div style={{ position: "relative", marginBottom: "16px" }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        fontSize: 40,
                        bgcolor:
                          !profileData?.profilePicture && !previewImage
                            ? "#1976d2"
                            : "transparent",
                        border: "4px solid #e0e0e0",
                      }}
                      src={
                        previewImage
                          ? previewImage
                          : profileData?.profilePicture?.name
                          ? URL.createObjectURL(profileData.profilePicture)
                          : profileData?.profilePicture
                          ? `${host}/uploads/picture/${profileData.profilePicture}`
                          : ""
                      }
                    >
                      {!previewImage &&
                        !profileData?.profilePicture &&
                        formData?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")}
                    </Avatar>

                    {isEditing && (
                      <label
                        style={{
                          position: "absolute",
                          bottom: 0,
                          right: 0,
                          backgroundColor: "#1976d2",
                          color: "white",
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          border: "3px solid white",
                          fontSize: "16px",
                        }}
                      >
                        📷
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={{ display: "none" }}
                        />
                      </label>
                    )}
                  </div>
                  <h2 style={{ fontSize: "24px" }}>{formData.name}</h2>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "16px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: getRoleColor(formData.role) + "20",
                        color: getRoleColor(formData.role),
                        border: `1px solid ${getRoleColor(formData.role)}40`,
                      }}
                    >
                      {formData.role}
                    </span>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "16px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: getStatusColor(formData.status) + "20",
                        color: getStatusColor(formData.status),
                        border: `1px solid ${getStatusColor(
                          formData.status
                        )}40`,
                      }}
                    >
                      {formData.status}
                    </span>
                  </div>
                </div>

                {/* Input Fields */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "24px",
                  }}
                >
                  {["name", "email", "phone", "password"].map((field, idx) => (
                    <div key={idx}>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          fontWeight: "600",
                          fontSize: "14px",
                          color: "#333",
                        }}
                      >
                        {field === "password"
                          ? "New Password"
                          : field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      {isEditing ? (
                        <input
                          type={field === "password" ? "password" : "text"}
                          name={field}
                          value={formData[field] || ""}
                          onChange={handleInputChange}
                          style={inputStyle}
                          onFocus={(e) =>
                            (e.target.style.borderColor =
                              inputFocusStyle.borderColor)
                          }
                          onBlur={(e) =>
                            (e.target.style.borderColor = "#e0e0e0")
                          }
                        />
                      ) : (
                        <div
                          style={{
                            padding: "12px 16px",
                            backgroundColor: "#f8f9fa",
                            borderRadius: "8px",
                            fontSize: "16px",
                            color: "#333",
                          }}
                        >
                          {field === "password" ? "••••••••" : formData[field]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Account Info */}
                <div
                  style={{
                    marginTop: "32px",
                    padding: "20px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "8px",
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <h3
                    style={{
                      marginBottom: "16px",
                      color: "#333",
                      fontSize: "18px",
                    }}
                  >
                    Account Information
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(250px, 1fr))",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#666" }}>Created:</strong>{" "}
                      {moment(profileData.createdAt).format(
                        "YYYY-MM-DD hh:mm:ss A"
                      )}
                    </div>
                    <div>
                      <strong style={{ color: "#666" }}>Updated:</strong>{" "}
                      {moment(profileData.updatedAt).format(
                        "YYYY-MM-DD hh:mm:ss A"
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Box>
    </Box>
  );
}
