import { useInputValidation } from "6pp";
import {
  Button,
  Container,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { adminLogin, getAdmin } from "../../redux/thunks/admin";
import GridMotion from "../GridMotion";

const AdminLogin = () => {
  const { isAdmin } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const secretKey = useInputValidation("");
  const items = [
    "Unimedia",
    <div key="jsx-item-1" style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "Unimedia",
    <div key="jsx-item-3"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
    <div key="jsx-item-2"style={{color:"#00CC99"}}>Unimedia</div>,
    "Unimedia",
    <div key="jsx-item-4"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
    // Add more items as needed
    <div key="jsx-item-4"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",<div key="jsx-item-4"style={{color:"#00CC99"}}>Unimedia</div>,
    "https://res.cloudinary.com/drmhmetvo/image/upload/v1742557436/fd734a92-d0c0-4736-bbef-061b22b4fe0f.png",
    "Unimedia",
  ];
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(adminLogin(secretKey.value));
  };

  useEffect(() => {
    dispatch(getAdmin());
  }, [dispatch]);

  if (isAdmin) return <Navigate to="/admin/dashboard" />;

  return (
    <>
     <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 1,
        }}
      >
        <GridMotion items={items} />
      </div> 
    <div
    >
      <Container
        component={"main"}
        maxWidth="xs"
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
            zIndex: 10,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography variant="h5">Admin Login</Typography>
          <Typography variant="h5">secretkey:abc123</Typography>
          <form
            style={{
              width: "100%",
              marginTop: "1rem",
            }}
            onSubmit={submitHandler}
          >
            <TextField
              required
              fullWidth
              label="Secret Key"
              type="password"
              margin="normal"
              variant="outlined"
              value={secretKey.value}
              onChange={secretKey.changeHandler}
            />

            <Button
              sx={{
                marginTop: "1rem",
              }}
              variant="contained"
              color="primary"
              type="submit"
              fullWidth
            >
              Login
            </Button>
          </form>
        </Paper>
      </Container>
    </div>
    </>
  );
};

export default AdminLogin;
