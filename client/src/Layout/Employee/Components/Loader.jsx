import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { CircularProgress } from "@mui/material";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  //   border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  borderRadius: "10px",
  display: "flex",
  //   gap: 1,
  justifyContent: "center",
};

export default function Loader({ loading, setLoading }) {
  const handleOpen = () => setLoading(true);
  const handleClose = () => setLoading(false);

  return (
    <div>
      {/* <Button onClick={handleOpen}>Open modal</Button> */}
      <Modal
        open={loading}
        // onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{ ...style }}>
          <Box
            sx={{
              display: "flex",
              px: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress size={25} />
          </Box>
          <Typography
            color="text.secondary"
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            Loading
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
