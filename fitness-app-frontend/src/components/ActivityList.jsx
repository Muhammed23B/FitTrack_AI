import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getActivities } from "../services/api";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      console.log(response.data);
      setActivities(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {activities.length === 0 && (
          <Typography variant="h6">
            No activities yet
          </Typography>
        )}

        {activities.map((activity) => (
          <Grid
            key={activity.id}
            size={{ xs: 12, sm: 6, md: 4 }}
          >
            <Card
              sx={{
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": { boxShadow: 6 },
              }}
              onClick={() => navigate(`/activities/${activity.id}`)}
            >
              <CardContent>
                <Typography variant="h6">
                  {activity.type}
                </Typography>
                <Typography>
                  Duration: {activity.duration} min
                </Typography>
                <Typography>
                  Calories: {activity.caloriesBurned}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ActivityList;