import React, { useContext, useState, useEffect } from "react";
import { Admin } from "../Context/AdminContext";
import {
  Box,
  Fab,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function ProductForm({ selectedProduct, update }) {
  const { InsertProduct, ViewCategories, categories, UpdateProduct } =
    useContext(Admin); // assumes ViewCategories is defined
  const [open, setOpen] = useState(false);
  const [filteredCategories, setFilteredCategories] = useState([]);

  const [formInfo, setFormInfo] = useState({
    title: "",
    category: "",
    price: "",
    unit: "",
    picture: "",
    description: "",
  });
  useEffect(() => {
    if (selectedProduct) {
      setFormInfo({
        title: selectedProduct?.title,
        category: selectedProduct?.category?._id,
        price: selectedProduct?.price,
        unit: selectedProduct?.unitOfMeasure,
        picture: selectedProduct?.picture,
        description: selectedProduct?.description,
      });
    } else {
      setFormInfo({
        title: "",
        category: "",
        price: "",
        unit: "",
        picture: "",
        description: "",
      });
    }
  }, [open]);
  useEffect(() => {
    ViewCategories();
  }, []);
  useEffect(() => {
    const filtered = categories?.filter((cat) => cat?.status == "Available");
    setFilteredCategories(filtered);
  }, [categories]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFormInfo({
      title: "",
      category: "",
      price: "",
      unit: "",
      picture: "",
      description: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleClose();
    // console.log(formInfo);
    const data = new FormData();
    data.append("title", formInfo.title);
    data.append("picture", formInfo.picture);
    data.append("category", formInfo.category);
    data.append("price", formInfo.price);
    data.append("unit", formInfo.unit);
    data.append("description", formInfo.description);
    if (selectedProduct) {
      UpdateProduct(selectedProduct?._id, data);
    } else {
      InsertProduct(data);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInfo((prev) => ({ ...prev, [name]: value }));
  };
  //   console.log(selectedProduct);
  return (
    <div>
      {update ? (
        <Button
          fullWidth
          //   onClick={() => setSelectedCategory(row)}
          onClick={handleClickOpen}
          color="info"
          variant="contained"
        >
          Update
        </Button>
      ) : (
        <Box sx={{ "& > :not(style)": { m: 1 } }}>
          <Fab
            onClick={handleClickOpen}
            sx={{ position: "fixed", bottom: 16, right: 16 }}
            color="warning"
            aria-label="add"
          >
            <AddIcon />
          </Fab>
        </Box>
      )}

      <Dialog
        maxWidth="md"
        fullWidth
        open={open}
        onClose={handleClose}
        component={"form"}
        onSubmit={handleSubmit}
      >
        <DialogTitle>Product Form</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Fill the form to add the product
          </DialogContentText>
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  autoFocus
                  required
                  margin="dense"
                  id="title"
                  name="title"
                  label="Enter product title"
                  fullWidth
                  variant="standard"
                  value={formInfo.title}
                  onChange={handleChange}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl
                  fullWidth
                  margin="dense"
                  variant="standard"
                  required
                >
                  <InputLabel id="category-label">Select Category</InputLabel>
                  <Select
                    labelId="category-label"
                    name="category"
                    value={formInfo.category}
                    onChange={handleChange}
                  >
                    {filteredCategories.map((cat) => (
                      <MenuItem key={cat?._id} value={cat?._id}>
                        {cat?.title}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  required
                  margin="dense"
                  id="price"
                  name="price"
                  label="Enter product price"
                  fullWidth
                  variant="standard"
                  type="number"
                  value={formInfo.price}
                  onChange={handleChange}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl
                  fullWidth
                  margin="dense"
                  variant="standard"
                  required
                >
                  <InputLabel id="unit-label">
                    Select Unit of Measure
                  </InputLabel>
                  <Select
                    labelId="unit-label"
                    name="unit"
                    value={formInfo.unit}
                    onChange={handleChange}
                  >
                    <MenuItem value="KG">Kilogram (KG)</MenuItem>
                    <MenuItem value="Litre">Litre</MenuItem>
                    <MenuItem value="PCS">Pieces (PCS)</MenuItem>
                    <MenuItem value="Gram">Gram</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  required={selectedProduct ? false : true}
                  margin="dense"
                  id="picture"
                  name="picture"
                  label="Upload product picture"
                  fullWidth
                  variant="standard"
                  InputLabelProps={{ shrink: true }}
                  type="file" // use file upload handling separately
                  onChange={(e) => {
                    const { name, value } = e.target;
                    setFormInfo((prev) => ({
                      ...prev,
                      [name]: e.target.files[0],
                    }));
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  required
                  margin="dense"
                  id="description"
                  name="description"
                  label="Type product description"
                  multiline
                  rows={2}
                  fullWidth
                  variant="standard"
                  value={formInfo.description}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit">{selectedProduct ? "Update" : "Insert"}</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
