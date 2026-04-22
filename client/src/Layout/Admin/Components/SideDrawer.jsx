import ReviewsIcon from "@mui/icons-material/Reviews";
import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { Admin } from "../Context/AdminContext";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import Logout from "@mui/icons-material/Logout";
import { toast } from "react-toastify";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

export default function SideDrawer() {
  const { activeNavOption, setActiveNavOption, user, navigate, host } =
    useContext(Admin);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const theme = useTheme();
  const sideOptions = [
    { title: "Dashboard", icon: <HomeIcon />, path: "/admin/" },
    { title: "Customers", icon: <GroupIcon />, path: "/admin/customers" },
    {
      title: "Employees",
      icon: <AssignmentIndIcon />,
      path: "/admin/employees",
    },
    {
      title: "Categories",
      icon: <CategoryIcon />,
      path: "/admin/categories",
    },
    {
      title: "Products",
      icon: <InventoryIcon />,
      path: "/admin/products",
    },
    {
      title: "Orders",
      icon: <ShoppingCartIcon />,
      path: "/admin/orders",
    },
    {
      title: "Feedbacks",
      icon: <ReviewsIcon />,
      path: "/admin/feedbacks",
    },
  ];
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        open={true}
        sx={{ backgroundColor: "#fbbf24" }}
        elevation={0}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              justifyContent: "flex-end",
            }}
          >
            {user && (
              <Typography sx={{ minWidth: 100, color: "black" }}>
                {user?.name}
              </Typography>
            )}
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
            <MenuItem
              component={Link}
              to="/admin/profile"
              onClick={handleClose}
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
              )}{" "}
              Profile
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                localStorage.removeItem("adminToken");
                navigate("/login");
                toast.success("Logged out!");
                handleClose();
              }}
            >
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={true}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              // fontFamily: "Poppins",
              fontWeight: "1000",
              fontSize: "35px",
            }}
          >
            Pay<span style={{ color: "#fbbf24" }}>Mate</span>
          </Typography>
        </Toolbar>
        <List sx={{ mt: 3 }}>
          {sideOptions.map((text, index) => (
            <ListItem
              component={Link}
              to={text.path}
              key={index}
              disablePadding
              sx={{
                display: "block",
                backgroundColor: activeNavOption == text.path && "#fbbf244f",
                borderLeft: activeNavOption == text.path && "5px solid #fbbf24",
              }}
            >
              <ListItemButton
                sx={{
                  color: activeNavOption == text.path ? "black" : "#6b6e75",
                  fontWeight: 600,
                }}
              >
                <ListItemIcon
                  sx={{
                    mr: "3",
                    color: activeNavOption == text.path ? "black" : "#6b6e75",
                  }}
                >
                  {text.icon}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        color:
                          activeNavOption == text.path ? "black" : "#6b6e75",
                        fontWeight: 600,
                      }}
                    >
                      {text.title}
                    </Typography>
                  }
                  sx={{
                    color: activeNavOption == text.path ? "black" : "#6b6e75",
                    fontWeight: 600,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
