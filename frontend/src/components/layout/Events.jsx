import React, { useState, useEffect } from "react";
import { Paper, Stack, Typography, Box, Link, Button } from "@mui/material";
import axios from "axios";
import { server } from "../../constants/config";
import moment from "moment";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const config = {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      };
      try {
        const { data } = await axios.get(`${server}/api/v1/user/event`, config);
        setEvents(data.events);
      } catch (error) {
        setError("Error fetching events");
        console.error("Error fetching events", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Stack spacing={3} padding={"2rem"} alignItems="center">
      {error ? (
        <Typography color="error">{error}</Typography>
      ) : Array.isArray(events) && events.length > 0 ? (
        events.map((event) => (
          <EventMapping
            key={event._id}
            name={event.name}
            description={event.description}
            date={event.date}
            time={event.time}
            fee={event.fee}
            organizer={event.organizer}
            onlinedetails={event.onlineDetails}
            offlinedetails={event.offlineDetails}
            image={event.Image.url}
          />
        ))
      ) : (
        <Typography>No events available</Typography>
      )}
    </Stack>
  );
};

const EventMapping = ({
  name,
  description,
  date,
  time,
  fee,
  organizer,
  onlinedetails,
  offlinedetails,
  image,
}) => (
  <Paper
    elevation={5}
    sx={{
      width: "24rem",
      borderRadius: "1.5rem",
      padding: "1.5rem",
      textAlign: "center",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    }}
  >
    <Typography variant="h6" fontWeight="bold">{name.toUpperCase()}</Typography>
    <Box sx={{ width: "100%", height: "12rem", overflow: "hidden", borderRadius: "1rem", mb: 2 }}>
      <img
        src={image}
        alt="Event"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </Box>
    <Typography variant="body1" gutterBottom>{description}</Typography>
    <Typography variant="body2" color="textSecondary">
      {`Date: ${moment(date).format("DD/MM/YYYY")} | Time: ${time}`}
    </Typography>
    <Typography variant="body2" color="textSecondary">{`Fee: ${fee}`}</Typography>
    <Typography variant="body2" color="textSecondary">{`Organizer: ${organizer}`}</Typography>
    {onlinedetails && (
      <Button variant="contained" color="primary" href={onlinedetails} sx={{ mt: 2 }}>Register Now</Button>
    )}
    {offlinedetails && (
      <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>{`Venue: ${offlinedetails}`}</Typography>
    )}
  </Paper>
);

export default Events;
