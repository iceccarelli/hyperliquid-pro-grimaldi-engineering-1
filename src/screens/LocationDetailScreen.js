import React, { useState, useContext } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  IconButton,
  Divider,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  LocationOn as LocationIcon,
  Business as ClientIcon,
  SmartToy as RobotIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Map as MapIcon,
} from "@mui/icons-material";
import AppContext from "../../contexts/AppContext";

const LocationDetailScreen = () => {
  const theme = useTheme();
  const { locations, clients, robots, updateLocation } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("overview");
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [locationData, setLocationData] = useState({});

  // For demo purposes, we'll use the first location
  // In a real app, you would get the location ID from the URL params
  const locationId = "LOC1001";
  const location = locations.find((l) => l.id === locationId) || {};

  const client = clients.find((c) => c.id === location.clientId) || {};
  const assignedRobots =
    robots.filter((r) => location.assignedRobots?.includes(r.id)) || [];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleEditDialogOpen = () => {
    setLocationData({
      name: location.name,
      type: location.type,
      address: location.address,
      size: location.size,
      floors: location.floors,
      status: location.status,
      cleaningSchedule: location.cleaningSchedule,
    });
    setEditDialogOpen(true);
  };

  const handleEditDialogClose = () => {
    setEditDialogOpen(false);
  };

  const handleLocationChange = (e) => {
    setLocationData({
      ...locationData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLocationUpdate = () => {
    updateLocation(locationId, locationData);
    handleEditDialogClose();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return theme.palette.success.main;
      case "Inactive":
        return theme.palette.error.main;
      case "Maintenance":
        return theme.palette.warning.main;
      default:
        return theme.palette.info.main;
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box
        mb={4}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Box>
          <Typography variant="h4" gutterBottom>
            {location.name || "Location Details"}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {location.type || "Type"} | {location.address || "Address"} | ID:{" "}
            {location.id || "ID"}
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<MapIcon />}
            sx={{ mr: 2 }}
          >
            View on Map
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<EditIcon />}
            onClick={handleEditDialogOpen}
          >
            Edit Location
          </Button>
        </Box>
      </Box>

      {/* Status Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                gutterBottom
              >
                Status
              </Typography>
              <Box display="flex" alignItems="center">
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    bgcolor: getStatusColor(location.status),
                    mr: 1,
                  }}
                />
                <Typography variant="h6">
                  {location.status || "Unknown"}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                gutterBottom
              >
                Size
              </Typography>
              <Typography variant="h6">{location.size || "Unknown"}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                gutterBottom
              >
                Floors
              </Typography>
              <Typography variant="h6">
                {location.floors || "Unknown"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                gutterBottom
              >
                Cleaning Schedule
              </Typography>
              <Typography variant="h6">
                {location.cleaningSchedule || "Unknown"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box mb={3}>
        <Box
          sx={{
            display: "flex",
            borderBottom: 1,
            borderColor: "divider",
            mb: 2,
          }}
        >
          <Button
            sx={{
              mr: 2,
              pb: 1,
              borderBottom:
                activeTab === "overview"
                  ? `2px solid ${theme.palette.primary.main}`
                  : "none",
              color:
                activeTab === "overview"
                  ? theme.palette.primary.main
                  : "inherit",
              borderRadius: 0,
            }}
            onClick={() => handleTabChange("overview")}
          >
            Overview
          </Button>
          <Button
            sx={{
              mr: 2,
              pb: 1,
              borderBottom:
                activeTab === "robots"
                  ? `2px solid ${theme.palette.primary.main}`
                  : "none",
              color:
                activeTab === "robots" ? theme.palette.primary.main : "inherit",
              borderRadius: 0,
            }}
            onClick={() => handleTabChange("robots")}
          >
            Assigned Robots
          </Button>
          <Button
            sx={{
              mr: 2,
              pb: 1,
              borderBottom:
                activeTab === "bookings"
                  ? `2px solid ${theme.palette.primary.main}`
                  : "none",
              color:
                activeTab === "bookings"
                  ? theme.palette.primary.main
                  : "inherit",
              borderRadius: 0,
            }}
            onClick={() => handleTabChange("bookings")}
          >
            Bookings
          </Button>
          <Button
            sx={{
              mr: 2,
              pb: 1,
              borderBottom:
                activeTab === "analytics"
                  ? `2px solid ${theme.palette.primary.main}`
                  : "none",
              color:
                activeTab === "analytics"
                  ? theme.palette.primary.main
                  : "inherit",
              borderRadius: 0,
            }}
            onClick={() => handleTabChange("analytics")}
          >
            Analytics
          </Button>
        </Box>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Location Information
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Name
                    </Typography>
                    <Typography variant="body1">
                      {location.name || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Type
                    </Typography>
                    <Typography variant="body1">
                      {location.type || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Address
                    </Typography>
                    <Typography variant="body1">
                      {location.address || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Size
                    </Typography>
                    <Typography variant="body1">
                      {location.size || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Floors
                    </Typography>
                    <Typography variant="body1">
                      {location.floors || "N/A"}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Features
                    </Typography>
                    <Box
                      sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}
                    >
                      {location.features?.map((feature, index) => (
                        <Chip key={index} label={feature} size="small" />
                      )) || "N/A"}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Client Information
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Client Name
                    </Typography>
                    <Typography variant="body1">
                      {client.name || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Client Type
                    </Typography>
                    <Typography variant="body1">
                      {client.type || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Contact Person
                    </Typography>
                    <Typography variant="body1">
                      {client.contactPerson || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Contact Email
                    </Typography>
                    <Typography variant="body1">
                      {client.contactEmail || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Contact Phone
                    </Typography>
                    <Typography variant="body1">
                      {client.contactPhone || "N/A"}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Service Level
                    </Typography>
                    <Chip
                      label={client.serviceLevel || "N/A"}
                      sx={{
                        bgcolor:
                          client.serviceLevel === "Premium Plus"
                            ? `${theme.palette.secondary.main}20`
                            : client.serviceLevel === "Premium"
                            ? `${theme.palette.primary.main}20`
                            : `${theme.palette.info.main}20`,
                        color:
                          client.serviceLevel === "Premium Plus"
                            ? theme.palette.secondary.main
                            : client.serviceLevel === "Premium"
                            ? theme.palette.primary.main
                            : theme.palette.info.main,
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {activeTab === "robots" && (
          <Card>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Typography variant="h6">Assigned Robots</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<AddIcon />}
                >
                  Assign Robot
                </Button>
              </Box>

              {assignedRobots.length > 0 ? (
                <Grid container spacing={3}>
                  {assignedRobots.map((robot) => (
                    <Grid item xs={12} sm={6} md={4} key={robot.id}>
                      <Card variant="outlined">
                        <CardContent>
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={2}
                          >
                            <Box display="flex" alignItems="center">
                              <Avatar
                                sx={{
                                  bgcolor: `${theme.palette.primary.main}20`,
                                  color: theme.palette.primary.main,
                                  mr: 2,
                                }}
                              >
                                <RobotIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="subtitle1">
                                  {robot.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="textSecondary"
                                >
                                  {robot.model}
                                </Typography>
                              </Box>
                            </Box>
                            <Box
                              sx={{
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                bgcolor:
                                  robot.status === "Operational"
                                    ? theme.palette.success.main
                                    : robot.status === "Warning"
                                    ? theme.palette.warning.main
                                    : theme.palette.error.main,
                              }}
                            />
                          </Box>
                          <Divider sx={{ mb: 2 }} />
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            mb={1}
                          >
                            <Typography variant="body2" color="textSecondary">
                              Type
                            </Typography>
                            <Typography variant="body2">
                              {robot.type}
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            mb={1}
                          >
                            <Typography variant="body2" color="textSecondary">
                              Health Score
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color:
                                  robot.healthScore >= 80
                                    ? theme.palette.success.main
                                    : robot.healthScore >= 60
                                    ? theme.palette.warning.main
                                    : theme.palette.error.main,
                              }}
                            >
                              {robot.healthScore}%
                            </Typography>
                          </Box>
                          <Box display="flex" justifyContent="space-between">
                            <Typography variant="body2" color="textSecondary">
                              Battery
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color:
                                  robot.batteryLevel >= 70
                                    ? theme.palette.success.main
                                    : robot.batteryLevel >= 30
                                    ? theme.palette.warning.main
                                    : theme.palette.error.main,
                              }}
                            >
                              {robot.batteryLevel}%
                            </Typography>
                          </Box>
                          <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                            View Details
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box
                  sx={{
                    p: 3,
                    textAlign: "center",
                    bgcolor: theme.palette.grey[100],
                    borderRadius: 1,
                  }}
                >
                  <Typography variant="body1" color="textSecondary">
                    No robots assigned to this location.
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        )}

        {activeTab === "bookings" && (
          <Card>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >
                <Typography variant="h6">Booking History</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<AddIcon />}
                >
                  Create Booking
                </Button>
              </Box>

              {/* Placeholder for booking history - in a real app, this would be populated from an API */}
              <Box
                sx={{
                  p: 3,
                  textAlign: "center",
                  bgcolor: theme.palette.grey[100],
                  borderRadius: 1,
                }}
              >
                <Typography variant="body1" color="textSecondary">
                  Booking history would be displayed here.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        )}

        {activeTab === "analytics" && (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Location Analytics
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Cleaning Efficiency
                      </Typography>
                      <Box
                        sx={{
                          p: 3,
                          textAlign: "center",
                          bgcolor: theme.palette.grey[100],
                          borderRadius: 1,
                        }}
                      >
                        <Typography variant="body1" color="textSecondary">
                          Cleaning efficiency chart would be displayed here.
                        </Typography>
                      </Box>
                      <Box sx={{ mt: 2 }}>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          mb={1}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Average Cleaning Time
                          </Typography>
                          <Typography variant="body2">
                            1.8 hours/1000 sq.m
                          </Typography>
                        </Box>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          mb={1}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Cleaning Quality Score
                          </Typography>
                          <Typography variant="body2">92%</Typography>
                        </Box>
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="body2" color="textSecondary">
                            Resource Utilization
                          </Typography>
                          <Typography variant="body2">85%</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Booking Trends
                      </Typography>
                      <Box
                        sx={{
                          p: 3,
                          textAlign: "center",
                          bgcolor: theme.palette.grey[100],
                          borderRadius: 1,
                        }}
                      >
                        <Typography variant="body1" color="textSecondary">
                          Booking trends chart would be displayed here.
                        </Typography>
                      </Box>
                      <Box sx={{ mt: 2 }}>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          mb={1}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Total Bookings (Last 30 Days)
                          </Typography>
                          <Typography variant="body2">12</Typography>
                        </Box>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          mb={1}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Completion Rate
                          </Typography>
                          <Typography variant="body2">94%</Typography>
                        </Box>
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="body2" color="textSecondary">
                            Average Duration
                          </Typography>
                          <Typography variant="body2">6.5 hours</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </Box>

      {/* Edit Location Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={handleEditDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit Location</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={locationData.name || ""}
              onChange={handleLocationChange}
              sx={{ mb: 2 }}
            />

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Type</InputLabel>
              <Select
                name="type"
                value={locationData.type || ""}
                label="Type"
                onChange={handleLocationChange}
              >
                <MenuItem value="Airport">Airport</MenuItem>
                <MenuItem value="Train Station">Train Station</MenuItem>
                <MenuItem value="Subway Station">Subway Station</MenuItem>
                <MenuItem value="Commercial Building">
                  Commercial Building
                </MenuItem>
                <MenuItem value="Shopping Mall">Shopping Mall</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Address"
              name="address"
              value={locationData.address || ""}
              onChange={handleLocationChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Size"
              name="size"
              value={locationData.size || ""}
              onChange={handleLocationChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Floors"
              name="floors"
              type="number"
              value={locationData.floors || ""}
              onChange={handleLocationChange}
              sx={{ mb: 2 }}
            />

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={locationData.status || ""}
                label="Status"
                onChange={handleLocationChange}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
                <MenuItem value="Maintenance">Maintenance</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Cleaning Schedule</InputLabel>
              <Select
                name="cleaningSchedule"
                value={locationData.cleaningSchedule || ""}
                label="Cleaning Schedule"
                onChange={handleLocationChange}
              >
                <MenuItem value="Daily">Daily</MenuItem>
                <MenuItem value="Twice Daily">Twice Daily</MenuItem>
                <MenuItem value="Weekly">Weekly</MenuItem>
                <MenuItem value="Bi-Weekly">Bi-Weekly</MenuItem>
                <MenuItem value="Monthly">Monthly</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditDialogClose}>Cancel</Button>
          <Button
            onClick={handleLocationUpdate}
            variant="contained"
            color="primary"
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LocationDetailScreen;
