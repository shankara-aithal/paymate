import React, { createContext } from "react";
import { useState } from "react";
import Loader from "../Components/Loader";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";
import Unauthorized from "../Components/Unauthorized";
export const Admin = createContext();
export default function AdminContext({ children }) {
  const host = "http://localhost:7005";
  const { pathname } = useLocation();
  const token = localStorage.getItem("adminToken") || null;
  let navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState(false);
  const [user, setUser] = useState(null);
  const [userAccounts, setUserAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [activeNavOption, setActiveNavOption] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    totalCustomers: 0,
    totalEmployees: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
  });

  const GetProfile = () => {
    axios
      .get(`${host}/user/getProfile`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setUser(res?.data?.user);
        } else {
          setUser(null);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };

  useEffect(() => {
    if (localStorage.getItem("adminToken") == null) {
      setUser(null);
    } else {
      GetProfile();
    }
  }, []);
  useEffect(() => {
    setActiveNavOption(pathname);
  }, [pathname]);
  const getUsers = (user) => {
    axios
      .get(`${host}/admin/getUsers/${user}`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setUserAccounts(res?.data?.users);
        } else {
          setUserAccounts([]);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const Register = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/user/register`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          toast.success(res.data.message);
          setTimeout(() => {
            setLoading(false);
            setState(false);
            if (data?.role == "customer") {
              navigate("/admin/customers");
            } else {
              navigate("/admin/employees");
            }
          }, 2000);
        } else {
          setLoading(false);
          setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const ViewCategories = () => {
    axios
      .get(`${host}/admin/viewCategories`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        if (res.data.success) {
          setCategories(res.data.categories);
          // toast.success(res.data.message);
          // setTimeout(() => {
          //   setLoading(false);
          //   setState(false);
          // }, 2000);
        } else {
          // setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const ViewProducts = () => {
    axios
      .get(`${host}/admin/viewProducts`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        if (res.data.success) {
          setAllProducts(res.data.products);
          // toast.success(res.data.message);
          // setTimeout(() => {
          //   setLoading(false);
          //   setState(false);
          // }, 2000);
        } else {
          // setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const getOrders = () => {
    axios
      .get(`${host}/admin/getOrders`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        if (res.data.success) {
          setAllOrders(res.data.orders);
          // toast.success(res.data.message);
          // setTimeout(() => {
          //   setLoading(false);
          //   setState(false);
          // }, 2000);
        } else {
          // setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const getDashboardStats = () => {
    axios
      .get(`${host}/admin/getDashboardStats`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        if (res.data.success) {
          setDashboardData({
            totalCustomers: res.data.totalCustomers,
            totalEmployees: res.data.totalEmployees,
            totalOrders: res.data.totalOrders,
            totalRevenue: res.data.totalRevenue,
            recentOrders: res.data.recentOrders,
          });
          // toast.success(res.data.message);
          // setTimeout(() => {
          //   setLoading(false);
          //   setState(false);
          // }, 2000);
        } else {
          // setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const getOrderFeedbacks = () => {
    axios
      .get(`${host}/admin/getOrderFeedbacks`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        if (res.data.success) {
          setFeedbacks(res.data.data);
          // toast.success(res.data.message);
          // setTimeout(() => {
          //   setLoading(false);
          //   setState(false);
          // }, 2000);
        } else {
          // setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const InsertCategory = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/admin/insertCategory`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            // setState(false);
            ViewCategories();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const InsertProduct = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/admin/insertProduct`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            // setState(false);
            ViewProducts();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const UpdateCategory = (id, data) => {
    // console.log(data);
    setState(true);
    axios
      .put(`${host}/admin/updateCategory/${id}`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            toast.success(res.data.message);
            // setState(false);
            ViewCategories();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const UpdateProduct = (id, data) => {
    // console.log(data);
    setState(true);
    axios
      .put(`${host}/admin/updateProduct/${id}`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            toast.success(res.data.message);
            // setState(false);
            ViewProducts();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const updateOrder = (id, data) => {
    // console.log(data);
    // setState(true);
    axios
      .put(`${host}/admin/updateOrder/${id}`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        // setLoading(true);
        if (res.data.success) {
          getOrders();
          setTimeout(() => {
            // setLoading(false);
            // setState(false);
            toast.success(res.data.message);
          }, 1000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const DeleteCategory = (id) => {
    // console.log(data);
    setState(true);
    axios
      .delete(`${host}/admin/deleteCategory/${id}`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            toast.success(res.data.message);
            // setState(false);
            ViewCategories();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const DeleteProduct = (id) => {
    // console.log(data);
    setState(true);
    axios
      .delete(`${host}/admin/deleteProduct/${id}`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          setTimeout(() => {
            setLoading(false);
            toast.success(res.data.message);
            // setState(false);
            ViewProducts();
          }, 2000);
        } else {
          setLoading(false);
          // setState(false);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const UpdateUserProfile = (data) => {
    axios
      .put(`${host}/user/UpdateUserProfile`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setUser(res?.data?.user);
        } else {
          setUser(null);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  return (
    <Admin.Provider
      value={{
        host,
        loading,
        setLoading,
        state,
        setState,
        user,
        setUser,
        navigate,
        activeNavOption,
        setActiveNavOption,
        getUsers,
        userAccounts,
        Register,
        InsertCategory,
        ViewCategories,
        categories,
        DeleteCategory,
        UpdateCategory,
        InsertProduct,
        ViewProducts,
        allProducts,
        UpdateProduct,
        DeleteProduct,
        allOrders,
        getOrders,
        updateOrder,
        dashboardData,
        getDashboardStats,
        UpdateUserProfile,
        feedbacks,
        getOrderFeedbacks,
      }}
    >
      {user && user?.role == "admin" ? children : <Unauthorized />}
      <Loader loading={loading} setLoading={setLoading} />
    </Admin.Provider>
  );
}
