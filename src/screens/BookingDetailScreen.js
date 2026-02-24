import React, { useState, useEffect, useMemo } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Tooltip,
  styled,
  Menu,
  ListItemIcon,
  ListItemText,
  Fade,
  CircularProgress,
  Breadcrumbs,
  Link,
  LinearProgress,
} from "@mui/material";
import {
  SmartToy as RobotIcon,
  Assignment as BookingIcon,
  Add as AddIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Schedule as ScheduleIcon,
  LocationOn as LocationIcon,
  Business as ClientIcon,
  MoreVert as MoreIcon,
  Sort as SortIcon,
  ViewList as ListViewIcon,
  ViewModule as GridViewIcon,
  NavigateNext as NavigateNextIcon,
  ArrowDropDown as ArrowDropDownIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  CalendarToday as CalendarIcon,
  GetApp as DownloadIcon,
  Print as PrintIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon,
  ArrowBack as ArrowBackIcon,
  Chat as ChatIcon,
  History as HistoryIcon,
  Notifications as NotificationsIcon,
  BatteryChargingFull as BatteryIcon,
  Thermostat as TemperatureIcon,
  Opacity as WaterIcon,
  Speed as SpeedIcon,
  Timeline as TimelineIcon,
  Build as ToolsIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Home as AddressIcon,
  EventNote as EventIcon,
  AccessTime as TimeIcon,
  Note as NoteIcon,
  Description as DescriptionIcon,
  CloudDownload as DownloadReportIcon,
  Share as ShareIcon,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
// Import mockData as default import
import mockData from "../data/mockData";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

// AWS-style card with hover effects and perfect symmetrical alignment
const AwsCard = styled(Card)(({ theme, isactive }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: "8px",
  transition: "all 0.2s ease-in-out",
  boxShadow:
    isactive === "true"
      ? "0 0 0 2px #0073bb, 0 8px 16px rgba(0,0,0,0.1)"
      : "0 1px 1px rgba(0,0,0,0.05)",
  position: "relative",
  overflow: "hidden",
  border: "1px solid #eaeded",
  backgroundColor: "#ffffff",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 0 0 2px #0073bb, 0 8px 16px rgba(0,0,0,0.1)",
    "& .aws-card-arrow": {
      transform: "translateX(4px)",
      opacity: 1,
    },
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "4px",
    height: "0%",
    backgroundColor: "#FF9900", // AWS orange
    transition: "height 0.2s ease-in-out",
  },
  "&:hover::before": {
    height: "100%",
  },
}));

const AwsCardActionArea = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: theme.spacing(2.5),
  position: "relative",
  height: "100%", // Ensure full height
  cursor: "pointer",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,115,187,0.02)",
    opacity: 0,
    transition: "opacity 0.2s ease-in-out",
    zIndex: 0,
  },
  "&:hover::before": {
    opacity: 1,
  },
}));

const AwsCardCategory = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  color: "#545b64", // AWS text secondary
  marginBottom: theme.spacing(1),
  fontWeight: 500,
  textTransform: "uppercase",
}));

const AwsCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.25rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  color: "#232f3e", // AWS dark blue
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
  },
}));

const AwsCardDescription = styled(Typography)(({ theme }) => ({
  fontSize: "0.875rem",
  color: "#545b64", // AWS text secondary
  marginBottom: theme.spacing(2),
}));

const AwsCardArrow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "auto",
  transition: "transform 0.2s ease-in-out, opacity 0.2s ease-in-out",
  opacity: 0.7,
  "& svg": {
    fontSize: "0.875rem",
    color: "#0073bb", // AWS blue
  },
}));

const AwsPageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(3),
  },
}));

const AwsPageTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.8rem",
  fontWeight: 600,
  color: "#232f3e", // AWS dark blue
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const AwsPageDescription = styled(Typography)(({ theme }) => ({
  fontSize: "1rem",
  color: "#545b64", // AWS text secondary
  maxWidth: 800,
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.875rem",
  },
}));

const AwsSectionHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
    "& > :first-of-type": {
      marginBottom: theme.spacing(1),
    },
  },
}));

const AwsSectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.1rem",
  fontWeight: 600,
  color: "#232f3e", // AWS dark blue
}));

// AWS-style table with hover effects
const AwsTable = styled(TableContainer)(({ theme }) => ({
  boxShadow: "0 1px 1px rgba(0,0,0,0.05)",
  borderRadius: "8px",
  border: "1px solid #eaeded",
  overflow: "hidden",
  "& .MuiTableHead-root": {
    backgroundColor: "#f8f8f8",
  },
  "& .MuiTableHead-root .MuiTableCell-root": {
    color: "#232f3e",
    fontWeight: 600,
    fontSize: "0.875rem",
    borderBottom: "1px solid #eaeded",
    padding: theme.spacing(1.5, 2),
  },
  "& .MuiTableBody-root .MuiTableRow-root": {
    transition: "all 0.2s ease-in-out",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.05)",
    },
  },
  "& .MuiTableBody-root .MuiTableCell-root": {
    padding: theme.spacing(1.5, 2),
    fontSize: "0.875rem",
    color: "#232f3e",
    borderBottom: "1px solid #eaeded",
  },
}));

// AWS-style button with hover effects
const AwsButton = styled(Button)(({ theme, variant }) => ({
  textTransform: "none",
  fontWeight: 500,
  borderRadius: "4px",
  transition: "all 0.2s ease-in-out",
  ...(variant === "contained"
    ? {
        backgroundColor: "#0073bb",
        color: "#ffffff",
        "&:hover": {
          backgroundColor: "#005b94",
          transform: "translateY(-1px)",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        },
      }
    : {
        color: "#0073bb",
        borderColor: "#0073bb",
        "&:hover": {
          backgroundColor: "rgba(0,115,187,0.05)",
          borderColor: "#005b94",
          transform: "translateY(-1px)",
        },
      }),
}));

// AWS-style tabs
const AwsTabs = styled(Tabs)(({ theme }) => ({
  minHeight: 48,
  "& .MuiTabs-indicator": {
    backgroundColor: "#FF9900", // AWS orange
    height: 3,
  },
}));

const AwsTab = styled(Tab)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 500,
  fontSize: "0.875rem",
  minHeight: 48,
  padding: theme.spacing(1, 2),
  color: "#545b64",
  "&.Mui-selected": {
    color: "#232f3e",
    fontWeight: 600,
  },
}));

// AWS-style icon button
const AwsIconButton = styled(IconButton)(({ theme }) => ({
  color: "#545b64",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.05)",
    color: "#0073bb",
    transform: "translateY(-1px)",
  },
}));

// AWS-style chip
const AwsChip = styled(Chip)(({ theme, color }) => ({
  borderRadius: "4px",
  height: 24,
  fontSize: "0.75rem",
  fontWeight: 500,
  backgroundColor: `${color}15`,
  color: color,
  "& .MuiChip-label": {
    padding: "0 8px",
  },
}));

// AWS-style summary card
const AwsSummaryCard = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  padding: theme.spacing(2),
  backgroundColor: "#f8f8f8",
  borderRadius: "8px",
  border: "1px solid #eaeded",
}));

const AwsSummaryTitle = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  color: "#545b64",
  marginBottom: theme.spacing(0.5),
  fontWeight: 500,
}));

const AwsSummaryValue = styled(Typography)(({ theme }) => ({
  fontSize: "2rem",
  fontWeight: 600,
  color: "#232f3e",
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.75rem",
  },
}));

const AwsSummaryChips = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.5),
}));

// Main BookingDetailScreen component
const BookingDetailScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // State
  const [currentTab, setCurrentTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [openReassignDialog, setOpenReassignDialog] = useState(false);
  const [openNoteDialog, setOpenNoteDialog] = useState(false);
  const [newNote, setNewNote] = useState("");

  // Get booking data from mockData
  const booking = useMemo(() => {
    return mockData.bookings.find((b) => b.id === id) || null;
  }, [id]);

  // Get robot data from mockData
  const robot = useMemo(() => {
    if (!booking) return null;
    return mockData.robots.find((r) => r.id === booking.robotId) || null;
  }, [booking]);

  // Get client data from mockData
  const client = useMemo(() => {
    if (!booking) return null;
    return mockData.clients.find((c) => c.id === booking.clientId) || null;
  }, [booking]);

  // Get location data from mockData
  const location = useMemo(() => {
    if (!booking) return null;
    return mockData.locations.find((l) => l.id === booking.locationId) || null;
  }, [booking]);

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "#1d8102"; // AWS green
      case "In Progress":
        return "#0073bb"; // AWS blue
      case "Pending":
      case "Scheduled":
        return "#ff9900"; // AWS orange
      case "Cancelled":
        return "#d13212"; // AWS red
      default:
        return "#545b64"; // AWS grey
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#d13212"; // AWS red
      case "Medium":
        return "#ff9900"; // AWS orange
      case "Low":
        return "#1d8102"; // AWS green
      default:
        return "#545b64"; // AWS grey
    }
  };

  const getRobotStatusColor = (status) => {
    switch (status) {
      case "Operational":
        return "#1d8102"; // AWS green
      case "Warning":
        return "#ff9900"; // AWS orange
      case "Critical":
        return "#d13212"; // AWS red
      default:
        return "#545b64"; // AWS grey
    }
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatDateTime = (dateTimeString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateTimeString).toLocaleDateString(undefined, options);
  };

  // Event handlers
  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const handleBack = () => {
    navigate("/bookings");
  };

  const handleOpenUpdateDialog = () => {
    setOpenUpdateDialog(true);
  };

  const handleCloseUpdateDialog = () => {
    setOpenUpdateDialog(false);
  };

  const handleOpenCancelDialog = () => {
    setOpenCancelDialog(true);
  };

  const handleCloseCancelDialog = () => {
    setOpenCancelDialog(false);
  };

  const handleOpenReassignDialog = () => {
    setOpenReassignDialog(true);
  };

  const handleCloseReassignDialog = () => {
    setOpenReassignDialog(false);
  };

  const handleOpenNoteDialog = () => {
    setOpenNoteDialog(true);
  };

  const handleCloseNoteDialog = () => {
    setOpenNoteDialog(false);
    setNewNote("");
  };

  const handleAddNote = () => {
    // Logic to add a new note
    handleCloseNoteDialog();
  };

  const handleUpdateStatus = () => {
    // Logic to update booking status
    handleCloseUpdateDialog();
  };

  const handleCancelBooking = () => {
    // Logic to cancel booking
    handleCloseCancelDialog();
  };

  const handleReassignRobot = () => {
    // Logic to reassign robot
    handleCloseReassignDialog();
  };

  // Mock task history data
  const taskHistory = [
    {
      id: "TH-001",
      action: "Booking Created",
      timestamp: "2025-04-10T14:30:00Z",
      user: "John Smith",
      details: "Booking created with High priority",
    },
    {
      id: "TH-002",
      action: "Robot Assigned",
      timestamp: "2025-04-10T14:35:00Z",
      user: "System",
      details: "HyperClean X12 assigned to booking",
    },
    {
      id: "TH-003",
      action: "Status Updated",
      timestamp: "2025-04-12T08:00:00Z",
      user: "System",
      details: "Status changed from Pending to In Progress",
    },
    {
      id: "TH-004",
      action: "Progress Update",
      timestamp: "2025-04-12T12:30:00Z",
      user: "HyperClean X12",
      details: "Cleaning progress at 25%",
    },
    {
      id: "TH-005",
      action: "Progress Update",
      timestamp: "2025-04-13T09:15:00Z",
      user: "HyperClean X12",
      details: "Cleaning progress at 45%",
    },
  ];

  // If booking not found
  if (!booking) {
    return (
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 }, py: 4 }}>
        <AwsCard>
          <Box sx={{ p: 4, textAlign: "center" }}>
            <InfoIcon sx={{ fontSize: 60, color: "#545b64", mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Booking Not Found
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
              The booking you are looking for does not exist or has been
              removed.
            </Typography>
            <AwsButton
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{ mt: 2 }}
            >
              Back to Bookings
            </AwsButton>
          </Box>
        </AwsCard>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 } }}>
      {/* Page Header */}
      <AwsPageHeader>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
        >
          <Box>
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize="small" />}
              aria-label="breadcrumb"
              sx={{ mb: 1 }}
            >
              <Link
                color="inherit"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleBack();
                }}
                sx={{
                  textDecoration: "none",
                  color: "#545b64",
                  "&:hover": { color: "#0073bb" },
                }}
              >
                Bookings
              </Link>
              <Typography color="textPrimary">{booking.id}</Typography>
            </Breadcrumbs>
            <AwsPageTitle>Booking Details</AwsPageTitle>
            <AwsPageDescription>
              View and manage details for booking {booking.id}.
            </AwsPageDescription>
          </Box>
          <Box display="flex" gap={1} mt={isMobile ? 2 : 0}>
            <AwsButton
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{ display: { xs: "none", sm: "flex" } }}
            >
              Back
            </AwsButton>
            <AwsButton
              variant="contained"
              startIcon={<EditIcon />}
              onClick={handleOpenUpdateDialog}
            >
              Update Status
            </AwsButton>
            <AwsButton
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleOpenCancelDialog}
            >
              Cancel
            </AwsButton>
          </Box>
        </Box>
      </AwsPageHeader>

      {/* Booking Status Card */}
      <AwsCard sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Booking ID
                </Typography>
                <Typography variant="h6">{booking.id}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Status
                </Typography>
                <AwsChip
                  label={booking.status}
                  color={getStatusColor(booking.status)}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Priority
                </Typography>
                <AwsChip
                  label={booking.priority}
                  color={getPriorityColor(booking.priority)}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Completion
                </Typography>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="h6">
                    {booking.completionPercentage}%
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={booking.completionPercentage}
                    sx={{
                      width: "100%",
                      height: 8,
                      borderRadius: 4,
                      bgcolor: "#eaeded",
                      "& .MuiLinearProgress-bar": {
                        bgcolor:
                          booking.completionPercentage > 70
                            ? "#1d8102"
                            : booking.completionPercentage > 40
                            ? "#ff9900"
                            : "#d13212",
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Service Type
                </Typography>
                <Typography variant="body1">{booking.service}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Start Date
                </Typography>
                <Typography variant="body1">
                  {formatDate(booking.startDate)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Due Date
                </Typography>
                <Typography variant="body1">
                  {formatDate(booking.dueDate)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Estimated Duration
                </Typography>
                <Typography variant="body1">
                  {booking.estimatedDuration} hours
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </AwsCard>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <AwsTabs
          value={currentTab}
          onChange={handleTabChange}
          aria-label="booking details tabs"
        >
          <AwsTab label="Overview" />
          <AwsTab label="Robot" />
          <AwsTab label="Client" />
          <AwsTab label="Task History" />
        </AwsTabs>
      </Box>

      {/* Tab Content */}
      {currentTab === 0 && (
        <Grid container spacing={3}>
          {/* Location Details */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Location Details</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <LocationIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Location Name
                      </Typography>
                      <Typography variant="body1">
                        {location?.name || booking.location}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <AddressIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Address
                      </Typography>
                      <Typography variant="body1">
                        {location?.address || "Address not available"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <DescriptionIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Area Description
                      </Typography>
                      <Typography variant="body1">
                        {location?.description ||
                          "Large open space with multiple sections requiring regular cleaning. Includes high-traffic areas and specialized zones."}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <InfoIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Special Instructions
                      </Typography>
                      <Typography variant="body1">
                        {booking.specialInstructions ||
                          "No special instructions provided."}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Service Details */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Service Details</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <BookingIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Service Type
                      </Typography>
                      <Typography variant="body1">{booking.service}</Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <ScheduleIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Schedule
                      </Typography>
                      <Typography variant="body1">
                        {booking.schedule || "One-time service"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <TimeIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Estimated Time
                      </Typography>
                      <Typography variant="body1">
                        {booking.estimatedDuration} hours (
                        {booking.estimatedDuration * 60} minutes)
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <NoteIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Notes
                      </Typography>
                      <Typography variant="body1">
                        {booking.notes || "No additional notes."}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Progress Chart */}
          <Grid item xs={12}>
            <AwsCard>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Progress Timeline</AwsSectionTitle>
                  <AwsButton startIcon={<DownloadReportIcon />} size="small">
                    Download Report
                  </AwsButton>
                </AwsSectionHeader>
                <Box sx={{ height: 300, mt: 2 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        {
                          date: "Apr 12, 08:00",
                          progress: 0,
                        },
                        {
                          date: "Apr 12, 10:00",
                          progress: 15,
                        },
                        {
                          date: "Apr 12, 12:30",
                          progress: 25,
                        },
                        {
                          date: "Apr 12, 15:00",
                          progress: 32,
                        },
                        {
                          date: "Apr 13, 09:15",
                          progress: 45,
                        },
                        {
                          date: "Apr 13, 12:00",
                          progress: 58,
                        },
                        {
                          date: "Apr 13, 15:30",
                          progress: 65,
                        },
                        {
                          date: "Apr 14, 10:00",
                          progress: booking.completionPercentage,
                        },
                      ]}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12 }}
                        tickMargin={10}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tickFormatter={(value) => `${value}%`}
                        tick={{ fontSize: 12 }}
                      />
                      <RechartsTooltip
                        formatter={(value) => [`${value}%`, "Progress"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="progress"
                        stroke="#0073bb"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>
        </Grid>
      )}

      {currentTab === 1 && (
        <Grid container spacing={3}>
          {/* Robot Details */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Robot Information</AwsSectionTitle>
                  <AwsButton
                    startIcon={<RefreshIcon />}
                    size="small"
                    onClick={handleOpenReassignDialog}
                  >
                    Reassign Robot
                  </AwsButton>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <RobotIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Robot Name
                      </Typography>
                      <Typography variant="body1">
                        {robot?.name || booking.robot}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <InfoIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Model
                      </Typography>
                      <Typography variant="body1">
                        {robot?.model || "HyperClean X12"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <BatteryIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Battery Level
                      </Typography>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body1">
                          {robot?.batteryLevel || "78"}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={robot?.batteryLevel || 78}
                          sx={{
                            width: 100,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: "#eaeded",
                            "& .MuiLinearProgress-bar": {
                              bgcolor:
                                (robot?.batteryLevel || 78) > 60
                                  ? "#1d8102"
                                  : (robot?.batteryLevel || 78) > 20
                                  ? "#ff9900"
                                  : "#d13212",
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <SpeedIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Status
                      </Typography>
                      <AwsChip
                        label={robot?.status || "Operational"}
                        color={getRobotStatusColor(
                          robot?.status || "Operational"
                        )}
                      />
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Robot Performance */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Performance Metrics</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <TimelineIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Efficiency Rating
                      </Typography>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body1">
                          {robot?.efficiencyRating || "92"}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={robot?.efficiencyRating || 92}
                          sx={{
                            width: 100,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: "#eaeded",
                            "& .MuiLinearProgress-bar": {
                              bgcolor: "#1d8102",
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <TemperatureIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Temperature
                      </Typography>
                      <Typography variant="body1">
                        {robot?.temperature || "36"}°C (Normal)
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <WaterIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Solution Level
                      </Typography>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body1">
                          {robot?.solutionLevel || "65"}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={robot?.solutionLevel || 65}
                          sx={{
                            width: 100,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: "#eaeded",
                            "& .MuiLinearProgress-bar": {
                              bgcolor:
                                (robot?.solutionLevel || 65) > 50
                                  ? "#1d8102"
                                  : (robot?.solutionLevel || 65) > 20
                                  ? "#ff9900"
                                  : "#d13212",
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <ToolsIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Maintenance Status
                      </Typography>
                      <AwsChip
                        label={robot?.maintenanceStatus || "Good"}
                        color={
                          robot?.maintenanceStatus === "Needs Service"
                            ? "#ff9900"
                            : "#1d8102"
                        }
                      />
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Robot Activity Log */}
          <Grid item xs={12}>
            <AwsCard>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Activity Log</AwsSectionTitle>
                </AwsSectionHeader>
                <AwsTable sx={{ mt: 2 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Activity</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Details</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {[
                        {
                          timestamp: "2025-04-12T08:05:00Z",
                          activity: "System Startup",
                          status: "Completed",
                          details: "All systems operational",
                        },
                        {
                          timestamp: "2025-04-12T08:10:00Z",
                          activity: "Area Scanning",
                          status: "Completed",
                          details: "Area mapped successfully",
                        },
                        {
                          timestamp: "2025-04-12T08:15:00Z",
                          activity: "Cleaning Initiated",
                          status: "Completed",
                          details: "Standard cleaning protocol activated",
                        },
                        {
                          timestamp: "2025-04-12T10:30:00Z",
                          activity: "Solution Refill",
                          status: "Completed",
                          details: "Cleaning solution refilled",
                        },
                        {
                          timestamp: "2025-04-12T12:45:00Z",
                          activity: "Obstacle Detection",
                          status: "Warning",
                          details: "Temporary obstruction detected and avoided",
                        },
                        {
                          timestamp: "2025-04-13T09:00:00Z",
                          activity: "System Restart",
                          status: "Completed",
                          details: "Scheduled restart completed successfully",
                        },
                      ].map((log, index) => (
                        <TableRow key={index}>
                          <TableCell>{formatDateTime(log.timestamp)}</TableCell>
                          <TableCell>{log.activity}</TableCell>
                          <TableCell>
                            <AwsChip
                              label={log.status}
                              color={
                                log.status === "Completed"
                                  ? "#1d8102"
                                  : log.status === "Warning"
                                  ? "#ff9900"
                                  : "#d13212"
                              }
                            />
                          </TableCell>
                          <TableCell>{log.details}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </AwsTable>
              </CardContent>
            </AwsCard>
          </Grid>
        </Grid>
      )}

      {currentTab === 2 && (
        <Grid container spacing={3}>
          {/* Client Details */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Client Information</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <ClientIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Client Name
                      </Typography>
                      <Typography variant="body1">
                        {client?.name || booking.client}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <PersonIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Contact Person
                      </Typography>
                      <Typography variant="body1">
                        {client?.contactPerson || "Robert Smith"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <EmailIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Email
                      </Typography>
                      <Typography variant="body1">
                        {client?.email || "rsmith@web.com"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <PhoneIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Phone
                      </Typography>
                      <Typography variant="body1">
                        {client?.phone || "+1 (212) 555-5678"}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Contract Details */}
          <Grid item xs={12} md={6}>
            <AwsCard sx={{ height: "100%" }}>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Contract Details</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <DescriptionIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Contract Type
                      </Typography>
                      <Typography variant="body1">
                        {client?.contractType || "Annual Service Agreement"}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <EventIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Contract Start
                      </Typography>
                      <Typography variant="body1">
                        {formatDate(client?.contractStart || "2024-11-15")}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <EventIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Contract End
                      </Typography>
                      <Typography variant="body1">
                        {formatDate(client?.contractEnd || "2026-11-14")}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <InfoIcon
                      sx={{ color: "#0073bb", mt: 0.5, fontSize: 20 }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        gutterBottom
                      >
                        Service Frequency
                      </Typography>
                      <Typography variant="body1">
                        {client?.serviceFrequency || "Weekly"}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Client Booking History */}
          <Grid item xs={12}>
            <AwsCard>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Booking History</AwsSectionTitle>
                </AwsSectionHeader>
                <AwsTable sx={{ mt: 2 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Booking ID</TableCell>
                        <TableCell>Service</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Completion</TableCell>
                        <TableCell align="center">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {mockData.bookings
                        .filter(
                          (b) =>
                            b.clientId === booking.clientId &&
                            b.id !== booking.id
                        )
                        .slice(0, 5)
                        .map((b) => (
                          <TableRow key={b.id}>
                            <TableCell>{b.id}</TableCell>
                            <TableCell>{b.service}</TableCell>
                            <TableCell>{formatDate(b.startDate)}</TableCell>
                            <TableCell>
                              <AwsChip
                                label={b.status}
                                color={getStatusColor(b.status)}
                              />
                            </TableCell>
                            <TableCell>
                              <Box display="flex" alignItems="center" gap={1}>
                                <Typography variant="body2">
                                  {b.completionPercentage}%
                                </Typography>
                                <LinearProgress
                                  variant="determinate"
                                  value={b.completionPercentage}
                                  sx={{
                                    width: 60,
                                    height: 6,
                                    borderRadius: 3,
                                    bgcolor: "#eaeded",
                                    "& .MuiLinearProgress-bar": {
                                      bgcolor:
                                        b.completionPercentage > 70
                                          ? "#1d8102"
                                          : b.completionPercentage > 40
                                          ? "#ff9900"
                                          : "#d13212",
                                      borderRadius: 3,
                                    },
                                  }}
                                />
                              </Box>
                            </TableCell>
                            <TableCell align="center">
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                }}
                              >
                                <Tooltip title="View Details">
                                  <AwsIconButton
                                    size="small"
                                    onClick={() =>
                                      navigate(`/bookings/${b.id}`)
                                    }
                                  >
                                    <ViewIcon fontSize="small" />
                                  </AwsIconButton>
                                </Tooltip>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </AwsTable>
              </CardContent>
            </AwsCard>
          </Grid>
        </Grid>
      )}

      {currentTab === 3 && (
        <Grid container spacing={3}>
          {/* Task History */}
          <Grid item xs={12}>
            <AwsCard>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Task History</AwsSectionTitle>
                  <AwsButton
                    startIcon={<ChatIcon />}
                    size="small"
                    onClick={handleOpenNoteDialog}
                  >
                    Add Note
                  </AwsButton>
                </AwsSectionHeader>
                <AwsTable sx={{ mt: 2 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Action</TableCell>
                        <TableCell>User</TableCell>
                        <TableCell>Details</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {taskHistory.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell>
                            {formatDateTime(task.timestamp)}
                          </TableCell>
                          <TableCell>{task.action}</TableCell>
                          <TableCell>{task.user}</TableCell>
                          <TableCell>{task.details}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </AwsTable>
              </CardContent>
            </AwsCard>
          </Grid>

          {/* Notifications */}
          <Grid item xs={12}>
            <AwsCard>
              <CardContent>
                <AwsSectionHeader>
                  <AwsSectionTitle>Notifications</AwsSectionTitle>
                </AwsSectionHeader>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  {[
                    {
                      id: "N-001",
                      type: "info",
                      message:
                        "Booking status updated from Pending to In Progress",
                      timestamp: "2025-04-12T08:00:00Z",
                    },
                    {
                      id: "N-002",
                      type: "warning",
                      message:
                        "Robot encountered a temporary obstacle during cleaning",
                      timestamp: "2025-04-12T12:45:00Z",
                    },
                    {
                      id: "N-003",
                      type: "info",
                      message: "Progress update: 45% complete",
                      timestamp: "2025-04-13T09:15:00Z",
                    },
                  ].map((notification) => (
                    <Box
                      key={notification.id}
                      sx={{
                        display: "flex",
                        p: 2,
                        borderRadius: "8px",
                        bgcolor:
                          notification.type === "info"
                            ? "rgba(0,115,187,0.05)"
                            : notification.type === "warning"
                            ? "rgba(255,153,0,0.05)"
                            : "rgba(209,50,18,0.05)",
                        border: "1px solid",
                        borderColor:
                          notification.type === "info"
                            ? "rgba(0,115,187,0.1)"
                            : notification.type === "warning"
                            ? "rgba(255,153,0,0.1)"
                            : "rgba(209,50,18,0.1)",
                      }}
                    >
                      <Box
                        sx={{
                          mr: 2,
                          display: "flex",
                          alignItems: "flex-start",
                        }}
                      >
                        {notification.type === "info" ? (
                          <InfoIcon sx={{ color: "#0073bb", fontSize: 20 }} />
                        ) : notification.type === "warning" ? (
                          <WarningIcon
                            sx={{ color: "#ff9900", fontSize: 20 }}
                          />
                        ) : (
                          <ErrorIcon sx={{ color: "#d13212", fontSize: 20 }} />
                        )}
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="body1">
                          {notification.message}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="textSecondary"
                          sx={{ mt: 0.5 }}
                        >
                          {formatDateTime(notification.timestamp)}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </AwsCard>
          </Grid>
        </Grid>
      )}

      {/* Update Status Dialog */}
      <Dialog
        open={openUpdateDialog}
        onClose={handleCloseUpdateDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "8px",
            boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
          },
        }}
      >
        <DialogTitle
          sx={{ bgcolor: "#f8f8f8", color: "#232f3e", fontWeight: 600 }}
        >
          Update Booking Status
        </DialogTitle>
        <DialogContent dividers>
          <FormControl fullWidth margin="normal">
            <InputLabel id="status-label">Status</InputLabel>
            <Select
              labelId="status-label"
              label="Status"
              defaultValue={booking.status}
            >
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Scheduled">Scheduled</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            margin="normal"
            label="Completion Percentage"
            type="number"
            defaultValue={booking.completionPercentage}
            InputProps={{
              inputProps: { min: 0, max: 100 },
            }}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Notes"
            multiline
            rows={4}
            placeholder="Enter any additional notes about this status update..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "#f8f8f8" }}>
          <AwsButton onClick={handleCloseUpdateDialog}>Cancel</AwsButton>
          <AwsButton
            variant="contained"
            onClick={handleUpdateStatus}
            startIcon={<CheckCircleIcon />}
          >
            Update Status
          </AwsButton>
        </DialogActions>
      </Dialog>

      {/* Cancel Booking Dialog */}
      <Dialog
        open={openCancelDialog}
        onClose={handleCloseCancelDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "8px",
            boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
          },
        }}
      >
        <DialogTitle
          sx={{ bgcolor: "#f8f8f8", color: "#232f3e", fontWeight: 600 }}
        >
          Cancel Booking
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            Are you sure you want to cancel this booking? This action cannot be
            undone.
          </Typography>
          <FormControl fullWidth margin="normal">
            <InputLabel id="cancel-reason-label">
              Cancellation Reason
            </InputLabel>
            <Select
              labelId="cancel-reason-label"
              label="Cancellation Reason"
              defaultValue=""
            >
              <MenuItem value="">Select a reason</MenuItem>
              <MenuItem value="Client Request">Client Request</MenuItem>
              <MenuItem value="Scheduling Conflict">
                Scheduling Conflict
              </MenuItem>
              <MenuItem value="Robot Unavailable">Robot Unavailable</MenuItem>
              <MenuItem value="Maintenance Issue">Maintenance Issue</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            margin="normal"
            label="Additional Notes"
            multiline
            rows={4}
            placeholder="Enter any additional notes about this cancellation..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "#f8f8f8" }}>
          <AwsButton onClick={handleCloseCancelDialog}>Back</AwsButton>
          <AwsButton
            color="error"
            variant="contained"
            onClick={handleCancelBooking}
            startIcon={<DeleteIcon />}
          >
            Cancel Booking
          </AwsButton>
        </DialogActions>
      </Dialog>

      {/* Reassign Robot Dialog */}
      <Dialog
        open={openReassignDialog}
        onClose={handleCloseReassignDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "8px",
            boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
          },
        }}
      >
        <DialogTitle
          sx={{ bgcolor: "#f8f8f8", color: "#232f3e", fontWeight: 600 }}
        >
          Reassign Robot
        </DialogTitle>
        <DialogContent dividers>
          <FormControl fullWidth margin="normal">
            <InputLabel id="robot-label">Robot</InputLabel>
            <Select
              labelId="robot-label"
              label="Robot"
              defaultValue={booking.robotId}
            >
              <MenuItem value="">Select Robot</MenuItem>
              <MenuItem value="HC-X12">HyperClean X12</MenuItem>
              <MenuItem value="SB-T8">SaniBot T8</MenuItem>
              <MenuItem value="HC-X15">HyperClean X15</MenuItem>
              <MenuItem value="GC-G5">GlassClean G5</MenuItem>
              <MenuItem value="FM-F3">FloorMaster F3</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            margin="normal"
            label="Reason for Reassignment"
            multiline
            rows={4}
            placeholder="Enter reason for reassigning the robot..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "#f8f8f8" }}>
          <AwsButton onClick={handleCloseReassignDialog}>Cancel</AwsButton>
          <AwsButton
            variant="contained"
            onClick={handleReassignRobot}
            startIcon={<RefreshIcon />}
          >
            Reassign Robot
          </AwsButton>
        </DialogActions>
      </Dialog>

      {/* Add Note Dialog */}
      <Dialog
        open={openNoteDialog}
        onClose={handleCloseNoteDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "8px",
            boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
          },
        }}
      >
        <DialogTitle
          sx={{ bgcolor: "#f8f8f8", color: "#232f3e", fontWeight: 600 }}
        >
          Add Note
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            fullWidth
            margin="normal"
            label="Note"
            multiline
            rows={4}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Enter your note here..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "#f8f8f8" }}>
          <AwsButton onClick={handleCloseNoteDialog}>Cancel</AwsButton>
          <AwsButton
            variant="contained"
            onClick={handleAddNote}
            startIcon={<AddIcon />}
            disabled={!newNote.trim()}
          >
            Add Note
          </AwsButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingDetailScreen;
