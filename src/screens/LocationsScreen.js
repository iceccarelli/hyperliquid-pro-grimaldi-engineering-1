import React, { useState, useContext } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Avatar,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  useTheme,
} from "@mui/material";
import {
  LocationOn as LocationIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Delete as DeleteIcon,
  Business as BuildingIcon,
  SmartToy as RobotIcon,
  Map as MapIcon,
  SquareFoot as SizeIcon,
  Layers as FloorsIcon,
  Category as FeaturesIcon,
  Assignment as BookingIcon,
} from "@mui/icons-material";
import AppContext from "../contexts/AppContext";

const LocationsScreen = () => {
  const theme = useTheme();
  const { locations, robots, bookings } = useContext(AppContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  // Filter locations based on search query and filters
  const filteredLocations = locations.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "All" || location.type === typeFilter;
    const matchesStatus =
      statusFilter === "All" || location.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Get unique location types for filter
  const locationTypes = [
    ...new Set(locations.map((location) => location.type)),
  ];

  // Get robots assigned to a specific location
  const getAssignedRobots = (locationId) => {
    return robots.filter((robot) => robot.location.id === locationId);
  };

  // Get bookings for a specific location
  const getLocationBookings = (locationId) => {
    return bookings.filter((booking) => booking.locationId === locationId);
  };

  const handleOpenDialog = (location) => {
    setSelectedLocation(location);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      {/* Page Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Locations
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage and monitor all cleaning locations across airports, train
          stations, and commercial buildings.
        </Typography>
      </Box>

      {/* Filters and Actions */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            placeholder="Search locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
            }}
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel id="type-filter-label">Type</InputLabel>
            <Select
              labelId="type-filter-label"
              value={typeFilter}
              label="Type"
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <MenuItem value="All">All Types</MenuItem>
              {locationTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel id="status-filter-label">Status</InputLabel>
            <Select
              labelId="status-filter-label"
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="All">All Statuses</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
              <MenuItem value="Maintenance">Maintenance</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          sx={{
            display: "flex",
            justifyContent: { xs: "flex-start", md: "flex-end" },
          }}
        >
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog(null)}
          >
            Add Location
          </Button>
        </Grid>
      </Grid>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.primary.light + "20",
                    color: theme.palette.primary.main,
                    mr: 2,
                  }}
                >
                  <BuildingIcon />
                </Avatar>
                <Typography variant="h6">Airports</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {locations.filter((l) => l.type === "Airport").length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Airport terminals and facilities
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.secondary.light + "20",
                    color: theme.palette.secondary.main,
                    mr: 2,
                  }}
                >
                  <BuildingIcon />
                </Avatar>
                <Typography variant="h6">Train Stations</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {locations.filter((l) => l.type === "Train Station").length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Train stations and platforms
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.info.light + "20",
                    color: theme.palette.info.main,
                    mr: 2,
                  }}
                >
                  <BuildingIcon />
                </Avatar>
                <Typography variant="h6">Commercial</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {
                  locations.filter(
                    (l) =>
                      l.type.includes("Commercial") ||
                      l.type.includes("Shopping")
                  ).length
                }
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Commercial buildings and malls
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.success.light + "20",
                    color: theme.palette.success.main,
                    mr: 2,
                  }}
                >
                  <LocationIcon />
                </Avatar>
                <Typography variant="h6">Total</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {locations.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total managed locations
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Location Cards */}
      <Grid container spacing={3}>
        {filteredLocations.map((location) => (
          <Grid item xs={12} sm={6} md={4} key={location.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: theme.shadows[8],
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  mb={2}
                >
                  <Box display="flex" alignItems="center">
                    <Avatar
                      sx={{
                        bgcolor:
                          location.type === "Airport"
                            ? theme.palette.primary.light + "20"
                            : location.type === "Train Station"
                            ? theme.palette.secondary.light + "20"
                            : theme.palette.info.light + "20",
                        color:
                          location.type === "Airport"
                            ? theme.palette.primary.main
                            : location.type === "Train Station"
                            ? theme.palette.secondary.main
                            : theme.palette.info.main,
                        mr: 2,
                      }}
                    >
                      <BuildingIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {location.name.length > 25
                          ? location.name.substring(0, 25) + "..."
                          : location.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {location.id} • {location.type}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    size="small"
                    label={location.status}
                    sx={{
                      bgcolor:
                        location.status === "Active"
                          ? theme.palette.success.light + "20"
                          : location.status === "Inactive"
                          ? theme.palette.error.light + "20"
                          : theme.palette.warning.light + "20",
                      color:
                        location.status === "Active"
                          ? theme.palette.success.main
                          : location.status === "Inactive"
                          ? theme.palette.error.main
                          : theme.palette.warning.main,
                      fontWeight: 500,
                    }}
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box mb={2}>
                  <Box display="flex" alignItems="center" mb={1}>
                    <LocationIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Address:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {location.address.length > 30
                        ? location.address.substring(0, 30) + "..."
                        : location.address}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" mb={1}>
                    <SizeIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Size:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {location.size.toLocaleString()} sq.m
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <FloorsIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Floors:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {location.floors}
                    </Typography>
                  </Box>
                </Box>

                <Box mb={2}>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    gutterBottom
                  >
                    Features
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {location.features.slice(0, 3).map((feature, index) => (
                      <Chip
                        key={index}
                        label={feature}
                        size="small"
                        sx={{
                          bgcolor: theme.palette.grey[100],
                          fontSize: "0.7rem",
                        }}
                      />
                    ))}
                    {location.features.length > 3 && (
                      <Chip
                        label={`+${location.features.length - 3}`}
                        size="small"
                        sx={{
                          bgcolor: theme.palette.grey[100],
                          fontSize: "0.7rem",
                        }}
                      />
                    )}
                  </Box>
                </Box>

                <Box display="flex" justifyContent="space-between">
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Assigned Robots
                    </Typography>
                    <Typography variant="body2">
                      {location.assignedRobots.length}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Active Bookings
                    </Typography>
                    <Typography variant="body2">
                      {
                        getLocationBookings(location.id).filter(
                          (b) =>
                            b.status === "Pending" ||
                            b.status === "In Progress" ||
                            b.status === "Scheduled"
                        ).length
                      }
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
              <Divider />
              <Box display="flex" justifyContent="space-between" p={1}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleOpenDialog(location)}
                >
                  Details
                </Button>
                <Box>
                  <IconButton size="small" color="primary">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Location Detail Dialog */}
      <Dialog
        open={openDialog && selectedLocation}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedLocation && (
          <>
            <DialogTitle>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box display="flex" alignItems="center">
                  <Avatar
                    sx={{
                      bgcolor:
                        selectedLocation.type === "Airport"
                          ? theme.palette.primary.light + "20"
                          : selectedLocation.type === "Train Station"
                          ? theme.palette.secondary.light + "20"
                          : theme.palette.info.light + "20",
                      color:
                        selectedLocation.type === "Airport"
                          ? theme.palette.primary.main
                          : selectedLocation.type === "Train Station"
                          ? theme.palette.secondary.main
                          : theme.palette.info.main,
                      mr: 2,
                    }}
                  >
                    <BuildingIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">
                      {selectedLocation.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {selectedLocation.id} • {selectedLocation.type}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={selectedLocation.status}
                  sx={{
                    bgcolor:
                      selectedLocation.status === "Active"
                        ? theme.palette.success.light + "20"
                        : selectedLocation.status === "Inactive"
                        ? theme.palette.error.light + "20"
                        : theme.palette.warning.light + "20",
                    color:
                      selectedLocation.status === "Active"
                        ? theme.palette.success.main
                        : selectedLocation.status === "Inactive"
                        ? theme.palette.error.main
                        : theme.palette.warning.main,
                    fontWeight: 500,
                  }}
                />
              </Box>
            </DialogTitle>
            <Divider />
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                aria-label="location details tabs"
              >
                <Tab label="Overview" />
                <Tab label="Assigned Robots" />
                <Tab label="Bookings" />
                <Tab label="Map" />
              </Tabs>
            </Box>
            <DialogContent>
              {/* Overview Tab */}
              {tabValue === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        General Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Type
                          </Typography>
                          <Typography variant="body1">
                            {selectedLocation.type}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Status
                          </Typography>
                          <Typography variant="body1">
                            {selectedLocation.status}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Address
                          </Typography>
                          <Typography variant="body1">
                            {selectedLocation.address}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Paper>

                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Specifications
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Size
                          </Typography>
                          <Typography variant="body1">
                            {selectedLocation.size.toLocaleString()} sq.m
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Floors
                          </Typography>
                          <Typography variant="body1">
                            {selectedLocation.floors}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            gutterBottom
                          >
                            Coordinates
                          </Typography>
                          <Typography variant="body2">
                            Lat: {selectedLocation.coordinates.lat}, Lng:{" "}
                            {selectedLocation.coordinates.lng}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Features
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={1}>
                        {selectedLocation.features.map((feature, index) => (
                          <Chip
                            key={index}
                            label={feature}
                            size="small"
                            sx={{
                              bgcolor: theme.palette.grey[100],
                              mb: 1,
                            }}
                          />
                        ))}
                      </Box>
                    </Paper>

                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Summary
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Box textAlign="center" p={1}>
                            <RobotIcon
                              sx={{
                                color: theme.palette.primary.main,
                                fontSize: 32,
                              }}
                            />
                            <Typography variant="h6">
                              {selectedLocation.assignedRobots.length}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Assigned Robots
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6}>
                          <Box textAlign="center" p={1}>
                            <BookingIcon
                              sx={{
                                color: theme.palette.secondary.main,
                                fontSize: 32,
                              }}
                            />
                            <Typography variant="h6">
                              {getLocationBookings(selectedLocation.id).length}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Total Bookings
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Divider sx={{ my: 1 }} />
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mt={1}
                          >
                            <Button
                              variant="outlined"
                              startIcon={<BookingIcon />}
                              size="small"
                            >
                              Schedule Cleaning
                            </Button>
                            <Button
                              variant="outlined"
                              startIcon={<RobotIcon />}
                              size="small"
                            >
                              Assign Robot
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                </Grid>
              )}

              {/* Assigned Robots Tab */}
              {tabValue === 1 && (
                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography variant="subtitle1">
                      Assigned Robots ({selectedLocation.assignedRobots.length})
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Assign New Robot
                    </Button>
                  </Box>

                  {selectedLocation.assignedRobots.length > 0 ? (
                    <List disablePadding>
                      {selectedLocation.assignedRobots.map((robotId) => {
                        const robot = robots.find((r) => r.id === robotId);
                        if (!robot) return null;

                        return (
                          <Paper
                            key={robot.id}
                            variant="outlined"
                            sx={{
                              mb: 2,
                              borderLeft: `4px solid ${
                                robot.status === "Operational"
                                  ? theme.palette.success.main
                                  : robot.status === "Warning"
                                  ? theme.palette.warning.main
                                  : theme.palette.error.main
                              }`,
                            }}
                          >
                            <ListItem
                              secondaryAction={
                                <IconButton edge="end" aria-label="view">
                                  <ViewIcon />
                                </IconButton>
                              }
                            >
                              <ListItemAvatar>
                                <Avatar
                                  sx={{
                                    bgcolor: theme.palette.primary.light + "20",
                                    color: theme.palette.primary.main,
                                  }}
                                >
                                  <RobotIcon />
                                </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                primary={
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="space-between"
                                  >
                                    <Typography variant="subtitle2">
                                      {robot.name}
                                    </Typography>
                                    <Chip
                                      size="small"
                                      label={robot.status}
                                      sx={{
                                        bgcolor:
                                          robot.status === "Operational"
                                            ? theme.palette.success.light + "20"
                                            : robot.status === "Warning"
                                            ? theme.palette.warning.light + "20"
                                            : theme.palette.error.light + "20",
                                        color:
                                          robot.status === "Operational"
                                            ? theme.palette.success.main
                                            : robot.status === "Warning"
                                            ? theme.palette.warning.main
                                            : theme.palette.error.main,
                                        fontWeight: 500,
                                      }}
                                    />
                                  </Box>
                                }
                                secondary={
                                  <>
                                    <Typography
                                      variant="body2"
                                      color="textSecondary"
                                    >
                                      {robot.id} • {robot.type}
                                    </Typography>
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      mt={1}
                                    >
                                      <Typography
                                        variant="body2"
                                        color="textSecondary"
                                        sx={{ mr: 1 }}
                                      >
                                        Health Score:
                                      </Typography>
                                      <Box sx={{ width: "100%", mr: 1 }}>
                                        <LinearProgress
                                          variant="determinate"
                                          value={robot.healthScore}
                                          sx={{
                                            height: 6,
                                            borderRadius: 3,
                                            bgcolor: theme.palette.grey[200],
                                            "& .MuiLinearProgress-bar": {
                                              borderRadius: 3,
                                              bgcolor:
                                                robot.healthScore > 70
                                                  ? theme.palette.success.main
                                                  : robot.healthScore > 40
                                                  ? theme.palette.warning.main
                                                  : theme.palette.error.main,
                                            },
                                          }}
                                        />
                                      </Box>
                                      <Typography
                                        variant="body2"
                                        color="textSecondary"
                                      >
                                        {robot.healthScore}%
                                      </Typography>
                                    </Box>
                                  </>
                                }
                              />
                            </ListItem>
                          </Paper>
                        );
                      })}
                    </List>
                  ) : (
                    <Box textAlign="center" py={4}>
                      <RobotIcon
                        sx={{
                          fontSize: 48,
                          color: theme.palette.grey[400],
                          mb: 2,
                        }}
                      />
                      <Typography
                        variant="h6"
                        color="textSecondary"
                        gutterBottom
                      >
                        No Robots Assigned
                      </Typography>
                      <Typography variant="body2" color="textSecondary" mb={2}>
                        This location doesn't have any robots assigned yet.
                      </Typography>
                      <Button variant="contained" startIcon={<AddIcon />}>
                        Assign Robot
                      </Button>
                    </Box>
                  )}
                </Box>
              )}

              {/* Bookings Tab */}
              {tabValue === 2 && (
                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography variant="subtitle1">
                      Bookings (
                      {getLocationBookings(selectedLocation.id).length})
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Create New Booking
                    </Button>
                  </Box>

                  {getLocationBookings(selectedLocation.id).length > 0 ? (
                    <List disablePadding>
                      {getLocationBookings(selectedLocation.id).map(
                        (booking) => (
                          <Paper
                            key={booking.id}
                            variant="outlined"
                            sx={{
                              mb: 2,
                              borderLeft: `4px solid ${
                                booking.status === "Completed"
                                  ? theme.palette.success.main
                                  : booking.status === "In Progress"
                                  ? theme.palette.info.main
                                  : booking.status === "Pending" ||
                                    booking.status === "Scheduled"
                                  ? theme.palette.warning.main
                                  : theme.palette.error.main
                              }`,
                            }}
                          >
                            <ListItem
                              secondaryAction={
                                <IconButton edge="end" aria-label="view">
                                  <ViewIcon />
                                </IconButton>
                              }
                            >
                              <ListItemAvatar>
                                <Avatar
                                  sx={{
                                    bgcolor:
                                      theme.palette.secondary.light + "20",
                                    color: theme.palette.secondary.main,
                                  }}
                                >
                                  <BookingIcon />
                                </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                primary={
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="space-between"
                                  >
                                    <Typography variant="subtitle2">
                                      {booking.service}
                                    </Typography>
                                    <Chip
                                      size="small"
                                      label={booking.status}
                                      sx={{
                                        bgcolor:
                                          booking.status === "Completed"
                                            ? theme.palette.success.light + "20"
                                            : booking.status === "In Progress"
                                            ? theme.palette.info.light + "20"
                                            : booking.status === "Pending" ||
                                              booking.status === "Scheduled"
                                            ? theme.palette.warning.light + "20"
                                            : theme.palette.error.light + "20",
                                        color:
                                          booking.status === "Completed"
                                            ? theme.palette.success.main
                                            : booking.status === "In Progress"
                                            ? theme.palette.info.main
                                            : booking.status === "Pending" ||
                                              booking.status === "Scheduled"
                                            ? theme.palette.warning.main
                                            : theme.palette.error.main,
                                        fontWeight: 500,
                                      }}
                                    />
                                  </Box>
                                }
                                secondary={
                                  <>
                                    <Typography
                                      variant="body2"
                                      color="textSecondary"
                                    >
                                      {booking.id} • Due: {booking.dueDate}
                                    </Typography>
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      mt={1}
                                    >
                                      <RobotIcon
                                        fontSize="small"
                                        sx={{
                                          mr: 0.5,
                                          color: "text.secondary",
                                          fontSize: 16,
                                        }}
                                      />
                                      <Typography
                                        variant="body2"
                                        color="textSecondary"
                                        sx={{ mr: 2 }}
                                      >
                                        {booking.robot}
                                      </Typography>
                                      <Chip
                                        size="small"
                                        label={booking.priority}
                                        sx={{
                                          bgcolor:
                                            booking.priority === "High"
                                              ? theme.palette.error.light + "20"
                                              : booking.priority === "Medium"
                                              ? theme.palette.warning.light +
                                                "20"
                                              : theme.palette.success.light +
                                                "20",
                                          color:
                                            booking.priority === "High"
                                              ? theme.palette.error.main
                                              : booking.priority === "Medium"
                                              ? theme.palette.warning.main
                                              : theme.palette.success.main,
                                          fontWeight: 500,
                                          height: 20,
                                          "& .MuiChip-label": {
                                            px: 1,
                                            fontSize: "0.7rem",
                                          },
                                        }}
                                      />
                                    </Box>
                                  </>
                                }
                              />
                            </ListItem>
                          </Paper>
                        )
                      )}
                    </List>
                  ) : (
                    <Box textAlign="center" py={4}>
                      <BookingIcon
                        sx={{
                          fontSize: 48,
                          color: theme.palette.grey[400],
                          mb: 2,
                        }}
                      />
                      <Typography
                        variant="h6"
                        color="textSecondary"
                        gutterBottom
                      >
                        No Bookings
                      </Typography>
                      <Typography variant="body2" color="textSecondary" mb={2}>
                        This location doesn't have any bookings yet.
                      </Typography>
                      <Button variant="contained" startIcon={<AddIcon />}>
                        Create Booking
                      </Button>
                    </Box>
                  )}
                </Box>
              )}

              {/* Map Tab */}
              {tabValue === 3 && (
                <Box>
                  <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
                    <Typography
                      variant="subtitle1"
                      gutterBottom
                      fontWeight={500}
                    >
                      Location Map
                    </Typography>
                    <Box
                      sx={{
                        height: 300,
                        bgcolor: theme.palette.grey[100],
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Box textAlign="center">
                        <MapIcon
                          sx={{
                            fontSize: 48,
                            color: theme.palette.grey[400],
                            mb: 2,
                          }}
                        />
                        <Typography variant="body2" color="textSecondary">
                          Map would be displayed here with location coordinates:
                          <br />
                          Lat: {selectedLocation.coordinates.lat}, Lng:{" "}
                          {selectedLocation.coordinates.lng}
                        </Typography>
                      </Box>
                    </Box>
                    <Box display="flex" justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        startIcon={<MapIcon />}
                        size="small"
                      >
                        Open in Full Screen
                      </Button>
                    </Box>
                  </Paper>

                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography
                      variant="subtitle1"
                      gutterBottom
                      fontWeight={500}
                    >
                      Nearby Locations
                    </Typography>
                    <List disablePadding>
                      {locations
                        .filter(
                          (loc) =>
                            loc.id !== selectedLocation.id &&
                            Math.abs(
                              loc.coordinates.lat -
                                selectedLocation.coordinates.lat
                            ) < 0.1 &&
                            Math.abs(
                              loc.coordinates.lng -
                                selectedLocation.coordinates.lng
                            ) < 0.1
                        )
                        .slice(0, 3)
                        .map((location) => (
                          <ListItem
                            key={location.id}
                            disablePadding
                            sx={{ mb: 1 }}
                          >
                            <ListItemAvatar>
                              <Avatar
                                sx={{
                                  bgcolor:
                                    location.type === "Airport"
                                      ? theme.palette.primary.light + "20"
                                      : location.type === "Train Station"
                                      ? theme.palette.secondary.light + "20"
                                      : theme.palette.info.light + "20",
                                  color:
                                    location.type === "Airport"
                                      ? theme.palette.primary.main
                                      : location.type === "Train Station"
                                      ? theme.palette.secondary.main
                                      : theme.palette.info.main,
                                }}
                              >
                                <BuildingIcon />
                              </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                              primary={location.name}
                              secondary={`${
                                location.type
                              } • ${location.address.substring(0, 30)}...`}
                            />
                          </ListItem>
                        ))}
                    </List>
                  </Paper>
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Close</Button>
              <Button variant="contained" color="primary">
                Edit Location
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default LocationsScreen;
