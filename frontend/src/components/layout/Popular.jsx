import {
  Paper,
  Stack,
  Pagination,
  Typography,
  Box,
  Avatar,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { server } from "../../constants/config";
import { fileFormat } from "../../lib/features";
import RenderPost from "../shared/RenderPost";
import moment from "moment";

const Popular = () => {
  const [post, setPost] = useState([]);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(10);
  const [isMobile, setIsMobile] = useState(false);
  const [dir, setDir] = useState("row");

  const handleChange = (event, value) => {
    setPage(value);
  };

  const checkViewportWidth = () => {
    const viewportWidth = window.innerWidth;
    setIsMobile(viewportWidth <= 500);
    if (viewportWidth <= 500) {
      setDir("column");
    }
  };

  useEffect(() => {
    checkViewportWidth();
    window.addEventListener("resize", checkViewportWidth);
    return () => {
      window.removeEventListener("resize", checkViewportWidth);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const config = {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      };
      try {
        const { data } = await axios.get(
          `${server}/api/v1/user/pinnedpost?page=${page}`,
          config
        );
        setPost(data.paginatedPosts);
        setCount(Math.ceil(data.totalPosts / 2));
      } catch (error) {
        console.error("Error fetching events", error);
      }
    };
    fetchData();
  }, [page]);

  return (
    <>
      <Stack direction={dir} padding={"2rem"} spacing={3}>
        {post.length > 0 ? (
          post.map((i) => (
            <Paper
              key={i._id}
              elevation={5}
              sx={{
                width: "70%",
                height: "22rem",
                margin: "1rem auto",
                padding: "1rem",
                borderRadius: "1rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "1.5rem",
                ...(isMobile && {
                  width: "100%",
                  height: "20rem",
                  margin: "1rem 0",
                  padding: "0.5rem",
                }),
              }}
            >
              <Stack spacing={2}>
                <Stack
                  direction={"row"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                  padding={"0.5rem"}
                >
                  <Stack
                    direction={"row"}
                    alignItems={"center"}
                    spacing={2}
                  >
                    <Avatar src={i.avatar} sx={{ width: 40, height: 40 }} />
                    <Typography
                      color={"blue"}
                      sx={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                    >
                      {`${i.name.charAt(0).toUpperCase()}${i.name.slice(1)}`}
                    </Typography>
                  </Stack>
                  <Typography style={{ fontSize: "0.8rem" }}>
                    {moment(i.createdAt).fromNow()}
                  </Typography>
                </Stack>
                <Box width={"100%"} height={"10rem"} textAlign="center">
                  <a
                    href={i.attachments.url}
                    target="_blank"
                    download
                    style={{ color: "black" }}
                  >
                    {RenderPost(
                      fileFormat(i.attachments.url),
                      i.attachments.url
                    )}
                  </a>
                </Box>
                <Typography sx={{ padding: "0.5rem" }}>{i.content}</Typography>
              </Stack>
            </Paper>
          ))
        ) : (
          <Typography>No Popular Posts Available</Typography>
        )}
      </Stack>
      <Stack alignItems={"center"} paddingBottom={"2rem"}>
        <Pagination count={count} page={page} onChange={handleChange} />
      </Stack>
    </>
  );
};

export default Popular;