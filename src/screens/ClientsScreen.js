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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
} from "@mui/material";
import {
  Business as ClientIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Delete as DeleteIcon,
  LocationOn as LocationIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Assignment as BookingIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  SmartToy as RobotIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import AppContext from "../contexts/AppContext";

const ClientsScreen = () => {
  const theme = useTheme();
  const { clients, locations, bookings } = useContext(AppContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedClient, setSelectedClient] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  // Filter clients based on search query and filters
  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "All" || client.type === typeFilter;
    const matchesStatus =
      statusFilter === "All" || client.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Get unique client types for filter
  const clientTypes = [...new Set(clients.map((client) => client.type))];

  // Get locations for a specific client
  const getClientLocations = (clientId) => {
    return locations.filter((location) => location.clientId === clientId);
  };

  // Get bookings for a specific client
  const getClientBookings = (clientId) => {
    return bookings.filter((booking) => booking.clientId === clientId);
  };

  const handleOpenDialog = (client) => {
    setSelectedClient(client);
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
          Clients
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage and monitor all client relationships and service contracts.
        </Typography>
      </Box>

      {/* Filters and Actions */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            placeholder="Search clients..."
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
              {clientTypes.map((type) => (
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
              <MenuItem value="New">New</MenuItem>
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
            Add Client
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
                  <ClientIcon />
                </Avatar>
                <Typography variant="h6">Airports</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {clients.filter((c) => c.type === "Airport").length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Airport clients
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
                  <ClientIcon />
                </Avatar>
                <Typography variant="h6">Train Stations</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {clients.filter((c) => c.type === "Train Station").length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Train station clients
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
                  <ClientIcon />
                </Avatar>
                <Typography variant="h6">Commercial</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {
                  clients.filter(
                    (c) =>
                      c.type.includes("Commercial") ||
                      c.type.includes("Shopping") ||
                      c.type.includes("Residential")
                  ).length
                }
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Commercial building clients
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
                  <ClientIcon />
                </Avatar>
                <Typography variant="h6">Total</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {clients.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total clients
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Client Cards */}
      <Grid container spacing={3}>
        {filteredClients.map((client) => (
          <Grid item xs={12} sm={6} md={4} key={client.id}>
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
                          client.type === "Airport"
                            ? theme.palette.primary.light + "20"
                            : client.type === "Train Station"
                            ? theme.palette.secondary.light + "20"
                            : theme.palette.info.light + "20",
                        color:
                          client.type === "Airport"
                            ? theme.palette.primary.main
                            : client.type === "Train Station"
                            ? theme.palette.secondary.main
                            : theme.palette.info.main,
                        mr: 2,
                      }}
                    >
                      <ClientIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {client.name.length > 25
                          ? client.name.substring(0, 25) + "..."
                          : client.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {client.id} • {client.type}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    size="small"
                    label={client.status}
                    sx={{
                      bgcolor:
                        client.status === "Active"
                          ? theme.palette.success.light + "20"
                          : client.status === "Inactive"
                          ? theme.palette.error.light + "20"
                          : theme.palette.info.light + "20",
                      color:
                        client.status === "Active"
                          ? theme.palette.success.main
                          : client.status === "Inactive"
                          ? theme.palette.error.main
                          : theme.palette.info.main,
                      fontWeight: 500,
                    }}
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box mb={2}>
                  <Box display="flex" alignItems="center" mb={1}>
                    <PersonIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Contact:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {client.contactPerson}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" mb={1}>
                    <EmailIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Email:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {client.email.length > 25
                        ? client.email.substring(0, 25) + "..."
                        : client.email}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <PhoneIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Phone:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {client.phone}
                    </Typography>
                  </Box>
                </Box>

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
                      {client.address.length > 30
                        ? client.address.substring(0, 30) + "..."
                        : client.address}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <CalendarIcon
                      fontSize="small"
                      sx={{ mr: 1, color: theme.palette.text.secondary }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Contract:
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {client.contractStart} to {client.contractEnd}
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" justifyContent="space-between">
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Total Bookings
                    </Typography>
                    <Typography variant="body2">
                      {client.totalBookings}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Active Bookings
                    </Typography>
                    <Typography variant="body2">
                      {client.activeBookings}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
              <Divider />
              <Box display="flex" justifyContent="space-between" p={1}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleOpenDialog(client)}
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

      {/* Client Detail Dialog */}
      <Dialog
        open={openDialog && selectedClient}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedClient && (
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
                        selectedClient.type === "Airport"
                          ? theme.palette.primary.light + "20"
                          : selectedClient.type === "Train Station"
                          ? theme.palette.secondary.light + "20"
                          : theme.palette.info.light + "20",
                      color:
                        selectedClient.type === "Airport"
                          ? theme.palette.primary.main
                          : selectedClient.type === "Train Station"
                          ? theme.palette.secondary.main
                          : theme.palette.info.main,
                      mr: 2,
                    }}
                  >
                    <ClientIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{selectedClient.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {selectedClient.id} • {selectedClient.type}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={selectedClient.status}
                  sx={{
                    bgcolor:
                      selectedClient.status === "Active"
                        ? theme.palette.success.light + "20"
                        : selectedClient.status === "Inactive"
                        ? theme.palette.error.light + "20"
                        : theme.palette.info.light + "20",
                    color:
                      selectedClient.status === "Active"
                        ? theme.palette.success.main
                        : selectedClient.status === "Inactive"
                        ? theme.palette.error.main
                        : theme.palette.info.main,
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
                aria-label="client details tabs"
              >
                <Tab label="Overview" />
                <Tab label="Locations" />
                <Tab label="Bookings" />
                <Tab label="Contract" />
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
                        Contact Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Contact Person
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.contactPerson}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Email
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.email}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Phone
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.phone}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Address
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.address}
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
                        Contract Details
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Start Date
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.contractStart}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            End Date
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.contractEnd}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Status
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.status}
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
                        Service Summary
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Box textAlign="center" p={1}>
                            <LocationIcon
                              sx={{
                                color: theme.palette.primary.main,
                                fontSize: 32,
                              }}
                            />
                            <Typography variant="h6">
                              {getClientLocations(selectedClient.id).length}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Locations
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
                              {selectedClient.totalBookings}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Total Bookings
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6}>
                          <Box textAlign="center" p={1}>
                            <RobotIcon
                              sx={{
                                color: theme.palette.info.main,
                                fontSize: 32,
                              }}
                            />
                            <Typography variant="h6">
                              {getClientLocations(selectedClient.id).reduce(
                                (total, location) =>
                                  total +
                                  (location.assignedRobots
                                    ? location.assignedRobots.length
                                    : 0),
                                0
                              )}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Assigned Robots
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6}>
                          <Box textAlign="center" p={1}>
                            <MoneyIcon
                              sx={{
                                color: theme.palette.success.main,
                                fontSize: 32,
                              }}
                            />
                            <Typography variant="h6">
                              {selectedClient.activeBookings}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              Active Bookings
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>
                    </Paper>

                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Quick Actions
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Button
                            variant="outlined"
                            startIcon={<BookingIcon />}
                            fullWidth
                            size="small"
                          >
                            New Booking
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            variant="outlined"
                            startIcon={<LocationIcon />}
                            fullWidth
                            size="small"
                          >
                            Add Location
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            variant="outlined"
                            startIcon={<CalendarIcon />}
                            fullWidth
                            size="small"
                          >
                            Renew Contract
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            variant="outlined"
                            startIcon={<EmailIcon />}
                            fullWidth
                            size="small"
                          >
                            Contact Client
                          </Button>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                </Grid>
              )}

              {/* Locations Tab */}
              {tabValue === 1 && (
                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography variant="subtitle1">
                      Client Locations (
                      {getClientLocations(selectedClient.id).length})
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Add New Location
                    </Button>
                  </Box>

                  {getClientLocations(selectedClient.id).length > 0 ? (
                    <TableContainer component={Paper} variant="outlined">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Location Name</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Size</TableCell>
                            <TableCell>Robots</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {getClientLocations(selectedClient.id).map(
                            (location) => (
                              <TableRow key={location.id} hover>
                                <TableCell>
                                  <Box display="flex" alignItems="center">
                                    <LocationIcon
                                      fontSize="small"
                                      sx={{
                                        mr: 1,
                                        color: theme.palette.primary.main,
                                      }}
                                    />
                                    <Typography variant="body2">
                                      {location.name}
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>{location.type}</TableCell>
                                <TableCell>
                                  {location.size.toLocaleString()} sq.m
                                </TableCell>
                                <TableCell>
                                  {location.assignedRobots.length}
                                </TableCell>
                                <TableCell>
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
                                </TableCell>
                                <TableCell align="right">
                                  <IconButton size="small" sx={{ mr: 1 }}>
                                    <ViewIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small">
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            )
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Box textAlign="center" py={4}>
                      <LocationIcon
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
                        No Locations
                      </Typography>
                      <Typography variant="body2" color="textSecondary" mb={2}>
                        This client doesn't have any locations yet.
                      </Typography>
                      <Button variant="contained" startIcon={<AddIcon />}>
                        Add Location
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
                      Client Bookings (
                      {getClientBookings(selectedClient.id).length})
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Create New Booking
                    </Button>
                  </Box>

                  {getClientBookings(selectedClient.id).length > 0 ? (
                    <TableContainer component={Paper} variant="outlined">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Booking ID</TableCell>
                            <TableCell>Service</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Robot</TableCell>
                            <TableCell>Due Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {getClientBookings(selectedClient.id).map(
                            (booking) => (
                              <TableRow key={booking.id} hover>
                                <TableCell>{booking.id}</TableCell>
                                <TableCell>{booking.service}</TableCell>
                                <TableCell>{booking.location}</TableCell>
                                <TableCell>
                                  <Box display="flex" alignItems="center">
                                    <RobotIcon
                                      fontSize="small"
                                      sx={{
                                        mr: 1,
                                        color: theme.palette.primary.main,
                                      }}
                                    />
                                    <Typography variant="body2">
                                      {booking.robot}
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>{booking.dueDate}</TableCell>
                                <TableCell>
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
                                </TableCell>
                                <TableCell align="right">
                                  <IconButton size="small" sx={{ mr: 1 }}>
                                    <ViewIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small">
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            )
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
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
                        This client doesn't have any bookings yet.
                      </Typography>
                      <Button variant="contained" startIcon={<AddIcon />}>
                        Create Booking
                      </Button>
                    </Box>
                  )}
                </Box>
              )}

              {/* Contract Tab */}
              {tabValue === 3 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Contract Details
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Contract ID
                          </Typography>
                          <Typography variant="body1">
                            CNT-{selectedClient.id.substring(3)}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Status
                          </Typography>
                          <Chip
                            size="small"
                            label={selectedClient.status}
                            sx={{
                              bgcolor:
                                selectedClient.status === "Active"
                                  ? theme.palette.success.light + "20"
                                  : selectedClient.status === "Inactive"
                                  ? theme.palette.error.light + "20"
                                  : theme.palette.info.light + "20",
                              color:
                                selectedClient.status === "Active"
                                  ? theme.palette.success.main
                                  : selectedClient.status === "Inactive"
                                  ? theme.palette.error.main
                                  : theme.palette.info.main,
                              fontWeight: 500,
                            }}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            Start Date
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.contractStart}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="textSecondary">
                            End Date
                          </Typography>
                          <Typography variant="body1">
                            {selectedClient.contractEnd}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="textSecondary">
                            Duration
                          </Typography>
                          <Typography variant="body1">
                            {Math.round(
                              (new Date(selectedClient.contractEnd) -
                                new Date(selectedClient.contractStart)) /
                                (1000 * 60 * 60 * 24 * 30)
                            )}{" "}
                            months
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
                        Contract Terms
                      </Typography>
                      <Box sx={{ height: 200, p: 1 }}>
                        {/* Placeholder for contract terms */}
                        <Box
                          sx={{
                            height: "100%",
                            bgcolor: theme.palette.grey[100],
                            borderRadius: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Contract terms and conditions would be displayed
                            here
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Service Level Agreement
                      </Typography>
                      <Box sx={{ height: 150, p: 1 }}>
                        {/* Placeholder for SLA */}
                        <Box
                          sx={{
                            height: "100%",
                            bgcolor: theme.palette.grey[100],
                            borderRadius: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Typography variant="body2" color="textSecondary">
                            Service Level Agreement details would be displayed
                            here
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>

                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        fontWeight={500}
                      >
                        Contract Actions
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Button
                            variant="outlined"
                            startIcon={<CalendarIcon />}
                            fullWidth
                            sx={{ mb: 2 }}
                          >
                            Renew Contract
                          </Button>
                          <Button
                            variant="outlined"
                            startIcon={<EditIcon />}
                            fullWidth
                            sx={{ mb: 2 }}
                          >
                            Amend Contract
                          </Button>
                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            fullWidth
                          >
                            Terminate Contract
                          </Button>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                </Grid>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Close</Button>
              <Button variant="contained" color="primary">
                Edit Client
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default ClientsScreen;
