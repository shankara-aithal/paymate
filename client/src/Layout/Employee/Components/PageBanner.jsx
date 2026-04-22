import { Breadcrumbs, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

export default function PageBanner({
  firstTitle,
  secondTitle,
  secondTitleLink,
  thirdTitle,
}) {
  return (
    <div>
      <Breadcrumbs sx={{ color: "GrayText" }} aria-label="breadcrumb">
        <Typography sx={{ color: "GrayText" }}>{firstTitle}</Typography>
        {secondTitle && (
          <Link
            style={{ textDecoration: "none", color: "GrayText" }}
            to={secondTitleLink}
          >
            {secondTitle}
          </Link>
        )}
        {thirdTitle && (
          <Typography sx={{ color: "text.primary" }}>{thirdTitle}</Typography>
        )}
      </Breadcrumbs>
    </div>
  );
}
