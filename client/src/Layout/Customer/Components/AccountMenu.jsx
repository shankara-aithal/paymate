import * as React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";
import { ShoppingCart } from "@mui/icons-material";
import ReorderIcon from "@mui/icons-material/Reorder";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
export default function AccountMenu({ user, navigate, setUser, host }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <React.Fragment>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          textAlign: "center",
          justifyContent: "flex-end",
          px: 2,
        }}
      >
        {/* <Typography sx={{ minWidth: 100 }}>Contact</Typography> */}
        <Typography
          sx={{ textTransform: "capitalize", fontWeight: "600" }}
          color="text.secondary"
        >
          {user?.name}
        </Typography>
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? "account-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
          >
            {user?.profile ? (
              <Avatar
                sx={{ width: 32, height: 32 }}
                src={`${host}/uploads/picture/${user?.profile}`}
              />
            ) : (
              <Avatar sx={{ width: 32, height: 32 }}>
                {user?.name?.slice(0, 1)}
              </Avatar>
            )}
          </IconButton>
        </Tooltip>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem component={Link} to="/profile" onClick={handleClose}>
          {user?.profile ? (
            <Avatar sx={{ width: 32, height: 32 }} src="" />
          ) : (
            <Avatar sx={{ width: 32, height: 32 }}>
              {user?.name?.slice(0, 1)}
            </Avatar>
          )}{" "}
          Profile
        </MenuItem>
        <Divider />
        <MenuItem component={Link} to="/cart" onClick={handleClose}>
          <ListItemIcon>
            <ShoppingCart fontSize="small" />
          </ListItemIcon>
          Cart
        </MenuItem>
        <MenuItem onClick={handleClose} component={Link} to="/orders">
          <ListItemIcon>
            <ReorderIcon fontSize="small" />
          </ListItemIcon>
          Orders
        </MenuItem>
        <MenuItem
          onClick={() => {
            localStorage.removeItem("customerToken");
            handleClose();
            setUser(null);
            navigate("/");
            toast.success("Logged out!");
          }}
        >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
