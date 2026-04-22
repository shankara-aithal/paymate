import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Rating,
  Avatar,
  Box,
  Container,
} from "@mui/material";
import axios from "axios";
import { useContext } from "react";
import { Admin } from "../Context/AdminContext";
import PageBanner from "../Components/PageBanner";

const FeedbackList = () => {
  const { feedbacks, getOrderFeedbacks } = useContext(Admin);
  useEffect(() => {
    getOrderFeedbacks();
  }, []);

  return (
    <Box>
      <Box sx={{ backgroundColor: "white", py: 3 }}>
        <Container maxWidth="xl">
          <PageBanner
            firstTitle="Home"
            secondTitle="Feedbacks"
            secondTitleLink="/admin/feedbacks"
          />
        </Container>
      </Box>
      <Grid container spacing={3} sx={{ padding: 2 }}>
        {feedbacks?.map((feedback, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <Card elevation={3}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={1}>
                  <Avatar>
                    {feedback.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {feedback.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {new Date(feedback.createdAt).toLocaleString()}
                    </Typography>
                  </Box>
                </Box>

                <Rating
                  name="read-only"
                  value={parseFloat(feedback.rating || "0")}
                  readOnly
                />

                {feedback.feedback && (
                  <Typography mt={1}>{feedback.feedback}</Typography>
                )}

                {feedback.products?.length > 0 && (
                  <Typography variant="body2" color="text.secondary" mt={2}>
                    Products Ordered:{" "}
                    {feedback.products.length > 1
                      ? `${feedback.products.length} items`
                      : feedback.products[0].product?.name || "1 item"}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FeedbackList;
