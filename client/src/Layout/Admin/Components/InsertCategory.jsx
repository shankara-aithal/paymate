import React from "react";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import { useContext } from "react";
import { Admin } from "../Context/AdminContext";
export default function InsertCategory() {
  const { InsertCategory } = useContext(Admin);
  const [open, setOpen] = React.useState(false);
  const [formInfo, setFormInfo] = useState({ title: "" });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFormInfo({ title: "" });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    handleClose();
    InsertCategory(formInfo);
  };

  return (
    <div>
      <Box sx={{ "& > :not(style)": { m: 1 } }}>
        <Fab
          onClick={handleClickOpen}
          sx={{
            position: "fixed",
            bottom: 16,
            right: 16,
          }}
          color="warning"
          aria-label="add"
        >
          <AddIcon />
        </Fab>
      </Box>
      <Dialog
        maxWidth="sm"
        fullWidth
        open={open}
        onClose={handleClose}
        component={"form"}
        onSubmit={handleSubmit}
      >
        <DialogTitle>Category form</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Fill the form to add the category
          </DialogContentText>
          <TextField
            autoFocus
            required
            margin="dense"
            id="title"
            name="title"
            label="Enter category"
            fullWidth
            variant="standard"
            value={formInfo?.title}
            onChange={(e) =>
              setFormInfo({ ...formInfo, [e.target.name]: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit">Insert</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
