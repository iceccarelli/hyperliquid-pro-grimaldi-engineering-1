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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Paper,
  useTheme,
} from "@mui/material";
import {
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  ShowChart as ShowChartIcon,
  Assessment as AssessmentIcon,
  SmartToy as RobotIcon,
  Business as ClientIcon,
  LocationOn as LocationIcon,
  Assignment as BookingIcon,
  CalendarToday as CalendarIcon,
  BatteryChargingFull as BatteryIcon,
  Speed as SpeedIcon,
  Warning as WarningIcon,
  Healing as MaintenanceIcon,
} from "@mui/icons-material";
import AppContext from "../contexts/AppContext";

const AnalyticsScreen = () => {
  const theme = useTheme();
  const { robots, locations, clients, bookings } = useContext(AppContext);

  const [timeRange, setTimeRange] = useState("month");
  const [tabValue, setTabValue] = useState(0);

  const handleTimeRangeChange = (event) => {
    setTimeRange(event.target.value);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Calculate summary metrics
  const totalRobots = robots.length;
  const operationalRobots = robots.filter(
    (r) => r.status === "Operational"
  ).length;
  const robotEfficiency = Math.round((operationalRobots / totalRobots) * 100);

  const totalBookings = bookings.length;
  const completedBookings = bookings.filter(
    (b) => b.status === "Completed"
  ).length;
  const bookingCompletionRate = Math.round(
    (completedBookings / totalBookings) * 100
  );

  const totalLocations = locations.length;
  const activeLocations = locations.filter((l) => l.status === "Active").length;
  const locationCoverage = Math.round((activeLocations / totalLocations) * 100);

  const totalClients = clients.length;
  const activeClients = clients.filter((c) => c.status === "Active").length;
  const clientRetentionRate = Math.round((activeClients / totalClients) * 100);

  // Mock data for charts
  const getChartPlaceholder = (title) => (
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
        <ShowChartIcon
          sx={{ fontSize: 48, color: theme.palette.grey[400], mb: 2 }}
        />
        <Typography variant="body2" color="textSecondary">
          {title} chart would be displayed here
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box>
      {/* Page Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Analytics
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Monitor performance metrics and gain insights into your cleaning
          operations.
        </Typography>
      </Box>

      {/* Time Range Filter */}
      <Box display="flex" justifyContent="flex-end" mb={3}>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel id="time-range-label">Time Range</InputLabel>
          <Select
            labelId="time-range-label"
            value={timeRange}
            label="Time Range"
            onChange={handleTimeRangeChange}
          >
            <MenuItem value="week">Last Week</MenuItem>
            <MenuItem value="month">Last Month</MenuItem>
            <MenuItem value="quarter">Last Quarter</MenuItem>
            <MenuItem value="year">Last Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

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
                  <RobotIcon />
                </Avatar>
                <Typography variant="h6">Robot Efficiency</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {robotEfficiency}%
              </Typography>
              <Box display="flex" alignItems="center">
                <TrendingUpIcon
                  sx={{ color: theme.palette.success.main, mr: 0.5 }}
                />
                <Typography variant="body2" color="success.main">
                  +5% from previous {timeRange}
                </Typography>
              </Box>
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
                  <BookingIcon />
                </Avatar>
                <Typography variant="h6">Completion Rate</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {bookingCompletionRate}%
              </Typography>
              <Box display="flex" alignItems="center">
                <TrendingUpIcon
                  sx={{ color: theme.palette.success.main, mr: 0.5 }}
                />
                <Typography variant="body2" color="success.main">
                  +3% from previous {timeRange}
                </Typography>
              </Box>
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
                  <LocationIcon />
                </Avatar>
                <Typography variant="h6">Location Coverage</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {locationCoverage}%
              </Typography>
              <Box display="flex" alignItems="center">
                <TrendingUpIcon
                  sx={{ color: theme.palette.success.main, mr: 0.5 }}
                />
                <Typography variant="body2" color="success.main">
                  +8% from previous {timeRange}
                </Typography>
              </Box>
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
                <Typography variant="h6">Client Retention</Typography>
              </Box>
              <Typography variant="h3" gutterBottom>
                {clientRetentionRate}%
              </Typography>
              <Box display="flex" alignItems="center">
                <TrendingDownIcon
                  sx={{ color: theme.palette.error.main, mr: 0.5 }}
                />
                <Typography variant="body2" color="error.main">
                  -2% from previous {timeRange}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Analytics Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="analytics tabs"
        >
          <Tab
            label="Performance"
            icon={<AssessmentIcon />}
            iconPosition="start"
          />
          <Tab
            label="Robot Analytics"
            icon={<RobotIcon />}
            iconPosition="start"
          />
          <Tab
            label="Booking Analytics"
            icon={<BookingIcon />}
            iconPosition="start"
          />
          <Tab
            label="Client Analytics"
            icon={<ClientIcon />}
            iconPosition="start"
          />
        </Tabs>
      </Box>

      {/* Performance Tab */}
      {tabValue === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Overall Performance Metrics
              </Typography>
              {getChartPlaceholder("Performance metrics")}
              <Box display="flex" justifyContent="space-between">
                <Chip
                  label="Robot Efficiency"
                  sx={{
                    bgcolor: theme.palette.primary.light + "20",
                    color: theme.palette.primary.main,
                  }}
                />
                <Chip
                  label="Booking Completion"
                  sx={{
                    bgcolor: theme.palette.secondary.light + "20",
                    color: theme.palette.secondary.main,
                  }}
                />
                <Chip
                  label="Location Coverage"
                  sx={{
                    bgcolor: theme.palette.info.light + "20",
                    color: theme.palette.info.main,
                  }}
                />
                <Chip
                  label="Client Retention"
                  sx={{
                    bgcolor: theme.palette.success.light + "20",
                    color: theme.palette.success.main,
                  }}
                />
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Cleaning Efficiency by Location Type
              </Typography>
              {getChartPlaceholder("Cleaning efficiency by location type")}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.primary.main}>
                      92%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Airports
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography
                      variant="h5"
                      color={theme.palette.secondary.main}
                    >
                      87%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Train Stations
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.info.main}>
                      89%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Commercial Buildings
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Resource Utilization
              </Typography>
              {getChartPlaceholder("Resource utilization")}
              <Divider sx={{ my: 2 }} />
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Robot Utilization
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    78%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Battery Efficiency
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    82%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Maintenance Ratio
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    12%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Downtime
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    8%
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Key Performance Indicators
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Average Cleaning Time
                </Typography>
                <Box display="flex" alignItems="center">
                  <SpeedIcon
                    sx={{ color: theme.palette.primary.main, mr: 1 }}
                  />
                  <Typography variant="h5">1.8</Typography>
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    hours/1000 sq.m
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Cleaning Quality Score
                </Typography>
                <Box display="flex" alignItems="center">
                  <AssessmentIcon
                    sx={{ color: theme.palette.secondary.main, mr: 1 }}
                  />
                  <Typography variant="h5">94%</Typography>
                </Box>
              </Box>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Customer Satisfaction
                </Typography>
                <Box display="flex" alignItems="center">
                  <ClientIcon
                    sx={{ color: theme.palette.success.main, mr: 1 }}
                  />
                  <Typography variant="h5">4.8</Typography>
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    out of 5
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Robot Analytics Tab */}
      {tabValue === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Robot Status Distribution
              </Typography>
              {getChartPlaceholder("Robot status distribution")}
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.success.main}>
                      {robots.filter((r) => r.status === "Operational").length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Operational
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.warning.main}>
                      {robots.filter((r) => r.status === "Warning").length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Warning
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.error.main}>
                      {robots.filter((r) => r.status === "Critical").length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Critical
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Robot Type Performance
              </Typography>
              {getChartPlaceholder("Robot type performance")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Floor Cleaners
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    92% efficiency
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Sanitizers
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    88% efficiency
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Vacuum Robots
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    85% efficiency
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Battery Performance
              </Typography>
              {getChartPlaceholder("Battery performance")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Average Battery Life
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    8.2 hours
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Charging Cycles
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    3.5 per day
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Battery Health
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    92%
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Maintenance Metrics
              </Typography>
              {getChartPlaceholder("Maintenance metrics")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Preventive Maintenance
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    85% adherence
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Mean Time Between Failures
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    42 days
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Repair Time
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    4.5 hours avg.
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Booking Analytics Tab */}
      {tabValue === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Booking Trends
              </Typography>
              {getChartPlaceholder("Booking trends")}
              <Box display="flex" justifyContent="space-between">
                <Chip
                  label="Scheduled"
                  sx={{
                    bgcolor: theme.palette.info.light + "20",
                    color: theme.palette.info.main,
                  }}
                />
                <Chip
                  label="In Progress"
                  sx={{
                    bgcolor: theme.palette.warning.light + "20",
                    color: theme.palette.warning.main,
                  }}
                />
                <Chip
                  label="Completed"
                  sx={{
                    bgcolor: theme.palette.success.light + "20",
                    color: theme.palette.success.main,
                  }}
                />
                <Chip
                  label="Cancelled"
                  sx={{
                    bgcolor: theme.palette.error.light + "20",
                    color: theme.palette.error.main,
                  }}
                />
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Booking Completion by Location Type
              </Typography>
              {getChartPlaceholder("Booking completion by location type")}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.primary.main}>
                      94%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Airports
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography
                      variant="h5"
                      color={theme.palette.secondary.main}
                    >
                      89%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Train Stations
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.info.main}>
                      91%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Commercial Buildings
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Booking Status Distribution
              </Typography>
              {getChartPlaceholder("Booking status distribution")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Completed
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {bookings.filter((b) => b.status === "Completed").length} (
                    {bookingCompletionRate}%)
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    In Progress
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {bookings.filter((b) => b.status === "In Progress").length}{" "}
                    (
                    {Math.round(
                      (bookings.filter((b) => b.status === "In Progress")
                        .length /
                        totalBookings) *
                        100
                    )}
                    %)
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Scheduled
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {bookings.filter((b) => b.status === "Scheduled").length} (
                    {Math.round(
                      (bookings.filter((b) => b.status === "Scheduled").length /
                        totalBookings) *
                        100
                    )}
                    %)
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Cancelled
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {bookings.filter((b) => b.status === "Cancelled").length} (
                    {Math.round(
                      (bookings.filter((b) => b.status === "Cancelled").length /
                        totalBookings) *
                        100
                    )}
                    %)
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Service Type Distribution
              </Typography>
              {getChartPlaceholder("Service type distribution")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Regular Cleaning
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    45%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Deep Cleaning
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    30%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Sanitization
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    20%
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Emergency Cleaning
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    5%
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Client Analytics Tab */}
      {tabValue === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Client Distribution by Type
              </Typography>
              {getChartPlaceholder("Client distribution by type")}
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.primary.main}>
                      {clients.filter((c) => c.type === "Airport").length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Airports
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography
                      variant="h5"
                      color={theme.palette.secondary.main}
                    >
                      {clients.filter((c) => c.type === "Train Station").length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Train Stations
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h5" color={theme.palette.info.main}>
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
                      Commercial
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Client Satisfaction
              </Typography>
              {getChartPlaceholder("Client satisfaction")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Overall Satisfaction
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    4.8/5.0
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Service Quality
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    4.9/5.0
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Timeliness
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    4.7/5.0
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Value for Money
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    4.6/5.0
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Client Retention
              </Typography>
              {getChartPlaceholder("Client retention")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Active Clients
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {activeClients} ({clientRetentionRate}%)
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    New Clients (Last {timeRange})
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {clients.filter((c) => c.status === "New").length}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Average Contract Duration
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    2.4 years
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Revenue by Client Type
              </Typography>
              {getChartPlaceholder("Revenue by client type")}
              <Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Airports
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    45% of revenue
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" color="textSecondary">
                    Train Stations
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    30% of revenue
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="textSecondary">
                    Commercial Buildings
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    25% of revenue
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default AnalyticsScreen;
