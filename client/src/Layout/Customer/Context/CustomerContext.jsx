import React, { createContext } from "react";
import { useState } from "react";
import Loader from "../Components/Loader";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";
export const Customer = createContext();
export default function CustomerContext({ children }) {
  const host = "http://localhost:7005";
  const token = localStorage.getItem("customerToken") || null;
  let navigate = useNavigate();
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState(false);
  const [user, setUser] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [productsInCart, setProductsInCart] = useState([]);
  const [orderedProducts, setOrderedProducts] = useState([]);
  const [otherProducts, setOtherProducts] = useState([]);
  const [singleProduct, setSingleProduct] = useState(null);
  const [allCategories, setAllCategories] = useState([]);
  const [activePath, setActivePath] = useState("/");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActivePath(pathname);
  }, [pathname]);

  const Register = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/user/register`, data)
      .then((res) => {
        // console.log(res.data);
        setLoading(true);
        if (res.data.success) {
          toast.success(res.data.message);
          setTimeout(() => {
            setLoading(false);
            setState(false);
            navigate("/login");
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
  const Login = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/user/login`, data)
      .then((res) => {
        setLoading(true);
        if (res.data.success) {
          toast.success(res.data.message);
          setUser(res?.data?.user);
          if (res?.data?.user?.role == "customer") {
            localStorage.setItem("customerToken", res.data.token);
          } else if (res?.data?.user?.role == "admin") {
            localStorage.setItem("adminToken", res.data.token);
          } else if (res?.data?.user?.role == "employee") {
            localStorage.setItem("employeeToken", res.data.token);
          }
          //   console.log(res.data);
          setTimeout(() => {
            setLoading(false);
            setState(false);
            if (res?.data?.user?.role == "customer") {
              navigate("/");
            } else if (res?.data?.user?.role == "admin") {
              navigate("/admin/");
            } else if (res?.data?.user?.role == "employee") {
              navigate("/employee/");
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
  const ViewCart = () => {
    // console.log(data);
    // setState(true);
    axios
      .get(`${host}/customer/ViewCart`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setProductsInCart(res.data.products);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });

    // setState(false);
  };
  const getUserOrders = () => {
    // console.log(data);
    // setState(true);
    axios
      .get(`${host}/customer/getUserOrders`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setOrderedProducts(res.data.orders);
        } else {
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
    if (localStorage.getItem("customerToken") == null) {
      setUser(null);
    } else {
      GetProfile();
      ViewCart();
    }
  }, []);
  const ViewProducts = () => {
    axios
      .get(`${host}/customer/ViewProducts`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setAllCategories(res?.data?.categories);
          setAllProducts(res?.data?.products);
        } else {
          // setUser(null);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const ViewSingleProduct = (id) => {
    axios
      .get(`${host}/customer/ViewSingleProduct/${id}`, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          setSingleProduct(res?.data?.product);
          setOtherProducts(res?.data?.otherProducts);
        } else {
          // setUser(null);
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };

  const addToCart = (id, quantity) => {
    // console.log(data);
    // setState(true);
    if (user) {
      axios
        .post(
          `${host}/customer/addToCart/${id}`,
          { quantity },
          {
            headers: {
              "auth-token": token, // ✅ use centralized token
            },
          }
        )
        .then((res) => {
          if (res.data.success) {
            toast.success(res.data.message);
            ViewCart();
          } else {
            toast.error(res.data.message);
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error(err.message);
        });
    } else {
      toast.warning("Login to add the product to cart!");
      navigate("/login");
    }
    // setState(false);
  };
  const placeOrder = (data) => {
    // console.log(data);
    setState(true);
    axios
      .post(`${host}/customer/placeOrder`, data, {
        headers: {
          "auth-token": token, // ✅ use centralized token
        },
      })
      .then((res) => {
        if (res.data.success) {
          // toast.success(res.data.message);
          // ViewCart();
          // console.log(res.data);
          navigate("/order-placed");
          ViewCart();
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
    // setState(false);
  };
  const removeFromCart = (id) => {
    // console.log(data);
    // setState(true);
    if (user) {
      axios
        .delete(`${host}/customer/removeFromCart/${id}`, {
          headers: {
            "auth-token": token, // ✅ use centralized token
          },
        })
        .then((res) => {
          if (res.data.success) {
            toast.success(res.data.message);
            ViewCart();
          } else {
            toast.error(res.data.message);
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error(err.message);
        });
    } else {
      toast.warning("Login to add the product to cart!");
      navigate("/login");
    }
    // setState(false);
  };
  const cancelOrder = (id) => {
    // console.log(data);
    // setState(true);
    if (user) {
      axios
        .put(
          `${host}/customer/cancelOrder/${id}`,
          { status: "Cancelled" },
          {
            headers: {
              "auth-token": token, // ✅ use centralized token
            },
          }
        )
        .then((res) => {
          if (res.data.success) {
            // toast.success(res.data.message);
            getUserOrders();
            ViewCart();
          } else {
            toast.error(res.data.message);
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error(err.message);
        });
    } else {
      toast.warning("Login to add the product to cart!");
      navigate("/login");
    }
    // setState(false);
  };
  const updateOrder = (id, data) => {
    // console.log(data);
    // setState(true);
    if (user) {
      axios
        .put(`${host}/customer/updateOrder/${id}`, data, {
          headers: {
            "auth-token": token, // ✅ use centralized token
          },
        })
        .then((res) => {
          if (res.data.success) {
            // toast.success(res.data.message);
            getUserOrders();
          } else {
            toast.error(res.data.message);
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error(err.message);
        });
    } else {
      toast.warning("Something went wrong while submitting feedback!");
      navigate("/login");
    }
    // setState(false);
  };

  return (
    <Customer.Provider
      value={{
        host,
        loading,
        setLoading,
        state,
        setState,
        user,
        setUser,
        Register,
        Login,
        navigate,
        ViewProducts,
        allProducts,
        allCategories,
        activePath,
        ViewSingleProduct,
        singleProduct,
        otherProducts,
        productsInCart,
        addToCart,
        removeFromCart,
        ViewCart,
        placeOrder,
        getUserOrders,
        orderedProducts,
        cancelOrder,
        updateOrder,
        UpdateUserProfile,
      }}
    >
      {children}
      <Loader loading={loading} setLoading={setLoading} />
    </Customer.Provider>
  );
}
