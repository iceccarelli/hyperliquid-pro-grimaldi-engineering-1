import React, { useState, useEffect, useCallback, useMemo } from "react";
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
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
// Import mockData as default import
import mockData from "../data/mockData";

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

// Main BookingsScreen component
const BookingsScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // State
  const [currentTab, setCurrentTab] = useState(0);
  const [viewMode, setViewMode] = useState("table");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    status: [],
    priority: [],
    client: [],
    robot: [],
  });
  const [sortConfig, setSortConfig] = useState({
    key: "dueDate",
    direction: "asc",
  });
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  // Get bookings data from mockData
  const bookings = useMemo(() => mockData.bookings || [], []);

  // Memoized booking summary
  const bookingSummary = useMemo(() => {
    const summary = {
      total: bookings.length,
      completed: 0,
      inProgress: 0,
      pending: 0,
      scheduled: 0,
      cancelled: 0,
    };

    bookings.forEach((booking) => {
      switch (booking.status) {
        case "Completed":
          summary.completed++;
          break;
        case "In Progress":
          summary.inProgress++;
          break;
        case "Pending":
          summary.pending++;
          break;
        case "Scheduled":
          summary.scheduled++;
          break;
        case "Cancelled":
          summary.cancelled++;
          break;
        default:
          break;
      }
    });

    return summary;
  }, [bookings]);

  // Filter bookings based on tab, search query, and filters
  const filteredBookings = useMemo(() => {
    let filtered = [...bookings];

    // Filter by tab
    if (currentTab === 1) {
      filtered = filtered.filter((booking) => booking.status === "In Progress");
    } else if (currentTab === 2) {
      filtered = filtered.filter(
        (booking) =>
          booking.status === "Pending" || booking.status === "Scheduled"
      );
    } else if (currentTab === 3) {
      filtered = filtered.filter((booking) => booking.status === "Completed");
    } else if (currentTab === 4) {
      filtered = filtered.filter((booking) => booking.status === "Cancelled");
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (booking) =>
          booking.id.toLowerCase().includes(query) ||
          booking.client.toLowerCase().includes(query) ||
          booking.location.toLowerCase().includes(query) ||
          booking.service.toLowerCase().includes(query) ||
          booking.robot.toLowerCase().includes(query)
      );
    }

    // Filter by selected filters
    if (selectedFilters.status.length > 0) {
      filtered = filtered.filter((booking) =>
        selectedFilters.status.includes(booking.status)
      );
    }

    if (selectedFilters.priority.length > 0) {
      filtered = filtered.filter((booking) =>
        selectedFilters.priority.includes(booking.priority)
      );
    }

    if (selectedFilters.client.length > 0) {
      filtered = filtered.filter((booking) =>
        selectedFilters.client.includes(booking.client)
      );
    }

    if (selectedFilters.robot.length > 0) {
      filtered = filtered.filter((booking) =>
        selectedFilters.robot.includes(booking.robot)
      );
    }

    // Sort bookings
    filtered.sort((a, b) => {
      const key = sortConfig.key;

      if (a[key] < b[key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [bookings, currentTab, searchQuery, selectedFilters, sortConfig]);

  // Helper functions
  const getStatusColor = useCallback((status) => {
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
  }, []);

  const getPriorityColor = useCallback((priority) => {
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
  }, []);

  const getStatusIcon = useCallback((status) => {
    switch (status) {
      case "Completed":
        return <CheckCircleIcon />;
      case "In Progress":
        return <InfoIcon />;
      case "Pending":
        return <ScheduleIcon />;
      case "Scheduled":
        return <CalendarIcon />;
      case "Cancelled":
        return <ErrorIcon />;
      default:
        return <InfoIcon />;
    }
  }, []);

  // Event handlers
  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleSortClick = (event) => {
    setSortAnchorEl(event.currentTarget);
  };

  const handleSortClose = () => {
    setSortAnchorEl(null);
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const newFilters = { ...prev };

      if (newFilters[filterType].includes(value)) {
        newFilters[filterType] = newFilters[filterType].filter(
          (item) => item !== value
        );
      } else {
        newFilters[filterType] = [...newFilters[filterType], value];
      }

      return newFilters;
    });
  };

  const handleSortChange = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key ? (prev.direction === "asc" ? "desc" : "asc") : "asc",
    }));
    handleSortClose();
  };

  const handleClearFilters = () => {
    setSelectedFilters({
      status: [],
      priority: [],
      client: [],
      robot: [],
    });
    setSearchQuery("");
    handleFilterClose();
  };

  const handleOpenCreateDialog = () => {
    setOpenCreateDialog(true);
  };

  const handleCloseCreateDialog = () => {
    setOpenCreateDialog(false);
  };

  const handleCreateBooking = () => {
    // Logic to create a new booking
    handleCloseCreateDialog();
  };

  const handleViewBooking = (bookingId) => {
    navigate(`/bookings/${bookingId}`);
  };

  // Get unique values for filters
  const uniqueStatuses = useMemo(
    () => [...new Set(bookings.map((booking) => booking.status))],
    [bookings]
  );

  const uniquePriorities = useMemo(
    () => [...new Set(bookings.map((booking) => booking.priority))],
    [bookings]
  );

  const uniqueClients = useMemo(
    () => [...new Set(bookings.map((booking) => booking.client))],
    [bookings]
  );

  const uniqueRobots = useMemo(
    () => [...new Set(bookings.map((booking) => booking.robot))],
    [bookings]
  );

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
            <AwsPageTitle>Bookings</AwsPageTitle>
            <AwsPageDescription>
              Manage and monitor all cleaning and maintenance bookings across
              your locations.
            </AwsPageDescription>
          </Box>
          <Box display="flex" gap={1} mt={isMobile ? 2 : 0}>
            <AwsButton
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenCreateDialog}
            >
              Create Booking
            </AwsButton>
            <AwsButton startIcon={<DownloadIcon />}>Export</AwsButton>
          </Box>
        </Box>
      </AwsPageHeader>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={4} md={2.4}>
          <AwsSummaryCard>
            <AwsSummaryTitle>Total Bookings</AwsSummaryTitle>
            <AwsSummaryValue>{bookingSummary.total}</AwsSummaryValue>
          </AwsSummaryCard>
        </Grid>
        <Grid item xs={6} sm={4} md={2.4}>
          <AwsSummaryCard>
            <AwsSummaryTitle>In Progress</AwsSummaryTitle>
            <AwsSummaryValue>{bookingSummary.inProgress}</AwsSummaryValue>
            <AwsChip
              size="small"
              label={`${Math.round(
                (bookingSummary.inProgress / bookingSummary.total) * 100
              )}%`}
              color="#0073bb"
            />
          </AwsSummaryCard>
        </Grid>
        <Grid item xs={6} sm={4} md={2.4}>
          <AwsSummaryCard>
            <AwsSummaryTitle>Pending</AwsSummaryTitle>
            <AwsSummaryValue>
              {bookingSummary.pending + bookingSummary.scheduled}
            </AwsSummaryValue>
            <AwsSummaryChips>
              <AwsChip
                size="small"
                label={`${bookingSummary.pending} Pending`}
                color="#ff9900"
              />
              <AwsChip
                size="small"
                label={`${bookingSummary.scheduled} Scheduled`}
                color="#ff9900"
              />
            </AwsSummaryChips>
          </AwsSummaryCard>
        </Grid>
        <Grid item xs={6} sm={4} md={2.4}>
          <AwsSummaryCard>
            <AwsSummaryTitle>Completed</AwsSummaryTitle>
            <AwsSummaryValue>{bookingSummary.completed}</AwsSummaryValue>
            <AwsChip
              size="small"
              label={`${Math.round(
                (bookingSummary.completed / bookingSummary.total) * 100
              )}%`}
              color="#1d8102"
            />
          </AwsSummaryCard>
        </Grid>
        <Grid item xs={6} sm={4} md={2.4}>
          <AwsSummaryCard>
            <AwsSummaryTitle>Cancelled</AwsSummaryTitle>
            <AwsSummaryValue>{bookingSummary.cancelled}</AwsSummaryValue>
            <AwsChip
              size="small"
              label={`${Math.round(
                (bookingSummary.cancelled / bookingSummary.total) * 100
              )}%`}
              color="#d13212"
            />
          </AwsSummaryCard>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <AwsTabs
          value={currentTab}
          onChange={handleTabChange}
          aria-label="booking tabs"
        >
          <AwsTab label="All Bookings" />
          <AwsTab label="In Progress" />
          <AwsTab label="Pending" />
          <AwsTab label="Completed" />
          <AwsTab label="Cancelled" />
        </AwsTabs>
      </Box>

      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexGrow: 1,
            maxWidth: { xs: "100%", sm: "60%" },
          }}
        >
          <TextField
            placeholder="Search bookings..."
            variant="outlined"
            size="small"
            fullWidth
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: "#545b64", mr: 1 }} />,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "4px",
                "& fieldset": {
                  borderColor: "#eaeded",
                },
                "&:hover fieldset": {
                  borderColor: "#d5dbdb",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#0073bb",
                },
              },
            }}
          />
          <AwsButton
            startIcon={<FilterIcon />}
            endIcon={<ArrowDropDownIcon />}
            onClick={handleFilterClick}
            sx={{
              minWidth: "auto",
              ...(Object.values(selectedFilters).some(
                (arr) => arr.length > 0
              ) && {
                backgroundColor: "rgba(0,115,187,0.1)",
              }),
            }}
          >
            Filter
          </AwsButton>
          <AwsButton
            startIcon={<SortIcon />}
            endIcon={<ArrowDropDownIcon />}
            onClick={handleSortClick}
            sx={{ minWidth: "auto" }}
          >
            Sort
          </AwsButton>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <AwsIconButton
            onClick={() => handleViewModeChange("table")}
            color={viewMode === "table" ? "primary" : "default"}
          >
            <ListViewIcon />
          </AwsIconButton>
          <AwsIconButton
            onClick={() => handleViewModeChange("grid")}
            color={viewMode === "grid" ? "primary" : "default"}
          >
            <GridViewIcon />
          </AwsIconButton>
          <AwsIconButton onClick={() => setLoading(true)}>
            <RefreshIcon />
          </AwsIconButton>
        </Box>
      </Box>

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={handleFilterClose}
        TransitionComponent={Fade}
        PaperProps={{
          sx: {
            width: 320,
            p: 1,
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          },
        }}
      >
        <Box sx={{ p: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Filter Bookings
          </Typography>
          <Divider sx={{ my: 1 }} />

          {/* Status Filter */}
          <Typography
            variant="subtitle2"
            fontWeight={600}
            sx={{ mt: 2, mb: 1 }}
          >
            Status
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {uniqueStatuses.map((status) => (
              <Chip
                key={status}
                label={status}
                size="small"
                onClick={() => handleFilterChange("status", status)}
                sx={{
                  backgroundColor: selectedFilters.status.includes(status)
                    ? `${getStatusColor(status)}15`
                    : "#f8f8f8",
                  color: selectedFilters.status.includes(status)
                    ? getStatusColor(status)
                    : "#545b64",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: selectedFilters.status.includes(status)
                      ? `${getStatusColor(status)}25`
                      : "#eaeded",
                  },
                }}
              />
            ))}
          </Box>

          {/* Priority Filter */}
          <Typography
            variant="subtitle2"
            fontWeight={600}
            sx={{ mt: 2, mb: 1 }}
          >
            Priority
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {uniquePriorities.map((priority) => (
              <Chip
                key={priority}
                label={priority}
                size="small"
                onClick={() => handleFilterChange("priority", priority)}
                sx={{
                  backgroundColor: selectedFilters.priority.includes(priority)
                    ? `${getPriorityColor(priority)}15`
                    : "#f8f8f8",
                  color: selectedFilters.priority.includes(priority)
                    ? getPriorityColor(priority)
                    : "#545b64",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: selectedFilters.priority.includes(priority)
                      ? `${getPriorityColor(priority)}25`
                      : "#eaeded",
                  },
                }}
              />
            ))}
          </Box>

          {/* Client Filter */}
          <Typography
            variant="subtitle2"
            fontWeight={600}
            sx={{ mt: 2, mb: 1 }}
          >
            Client
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.5,
              maxHeight: 100,
              overflowY: "auto",
            }}
          >
            {uniqueClients.map((client) => (
              <Chip
                key={client}
                label={client}
                size="small"
                onClick={() => handleFilterChange("client", client)}
                sx={{
                  backgroundColor: selectedFilters.client.includes(client)
                    ? "rgba(0,115,187,0.1)"
                    : "#f8f8f8",
                  color: selectedFilters.client.includes(client)
                    ? "#0073bb"
                    : "#545b64",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: selectedFilters.client.includes(client)
                      ? "rgba(0,115,187,0.2)"
                      : "#eaeded",
                  },
                }}
              />
            ))}
          </Box>

          {/* Robot Filter */}
          <Typography
            variant="subtitle2"
            fontWeight={600}
            sx={{ mt: 2, mb: 1 }}
          >
            Robot
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.5,
              maxHeight: 100,
              overflowY: "auto",
            }}
          >
            {uniqueRobots.map((robot) => (
              <Chip
                key={robot}
                label={robot}
                size="small"
                onClick={() => handleFilterChange("robot", robot)}
                sx={{
                  backgroundColor: selectedFilters.robot.includes(robot)
                    ? "rgba(0,115,187,0.1)"
                    : "#f8f8f8",
                  color: selectedFilters.robot.includes(robot)
                    ? "#0073bb"
                    : "#545b64",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: selectedFilters.robot.includes(robot)
                      ? "rgba(0,115,187,0.2)"
                      : "#eaeded",
                  },
                }}
              />
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <AwsButton onClick={handleClearFilters}>Clear Filters</AwsButton>
          </Box>
        </Box>
      </Menu>

      {/* Sort Menu */}
      <Menu
        anchorEl={sortAnchorEl}
        open={Boolean(sortAnchorEl)}
        onClose={handleSortClose}
        TransitionComponent={Fade}
        PaperProps={{
          sx: {
            width: 200,
            p: 1,
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          },
        }}
      >
        <Box sx={{ p: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Sort By
          </Typography>
          <Divider sx={{ my: 1 }} />
          <MenuItem
            onClick={() => handleSortChange("dueDate")}
            sx={{
              borderRadius: "4px",
              color: sortConfig.key === "dueDate" ? "#0073bb" : "#232f3e",
              fontWeight: sortConfig.key === "dueDate" ? 600 : 400,
            }}
          >
            <ListItemText>
              Due Date
              {sortConfig.key === "dueDate" && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({sortConfig.direction === "asc" ? "Asc" : "Desc"})
                </Typography>
              )}
            </ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => handleSortChange("startDate")}
            sx={{
              borderRadius: "4px",
              color: sortConfig.key === "startDate" ? "#0073bb" : "#232f3e",
              fontWeight: sortConfig.key === "startDate" ? 600 : 400,
            }}
          >
            <ListItemText>
              Start Date
              {sortConfig.key === "startDate" && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({sortConfig.direction === "asc" ? "Asc" : "Desc"})
                </Typography>
              )}
            </ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => handleSortChange("client")}
            sx={{
              borderRadius: "4px",
              color: sortConfig.key === "client" ? "#0073bb" : "#232f3e",
              fontWeight: sortConfig.key === "client" ? 600 : 400,
            }}
          >
            <ListItemText>
              Client
              {sortConfig.key === "client" && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({sortConfig.direction === "asc" ? "A-Z" : "Z-A"})
                </Typography>
              )}
            </ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => handleSortChange("priority")}
            sx={{
              borderRadius: "4px",
              color: sortConfig.key === "priority" ? "#0073bb" : "#232f3e",
              fontWeight: sortConfig.key === "priority" ? 600 : 400,
            }}
          >
            <ListItemText>
              Priority
              {sortConfig.key === "priority" && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({sortConfig.direction === "asc" ? "Low-High" : "High-Low"})
                </Typography>
              )}
            </ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => handleSortChange("status")}
            sx={{
              borderRadius: "4px",
              color: sortConfig.key === "status" ? "#0073bb" : "#232f3e",
              fontWeight: sortConfig.key === "status" ? 600 : 400,
            }}
          >
            <ListItemText>
              Status
              {sortConfig.key === "status" && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({sortConfig.direction === "asc" ? "A-Z" : "Z-A"})
                </Typography>
              )}
            </ListItemText>
          </MenuItem>
        </Box>
      </Menu>

      {/* Loading State */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
          }}
        >
          <CircularProgress size={60} sx={{ color: "#0073bb" }} />
        </Box>
      )}

      {/* No Results */}
      {!loading && filteredBookings.length === 0 && (
        <AwsCard>
          <Box sx={{ p: 4, textAlign: "center" }}>
            <InfoIcon sx={{ fontSize: 60, color: "#545b64", mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              No Bookings Found
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
              {searchQuery ||
              Object.values(selectedFilters).some((arr) => arr.length > 0)
                ? "No bookings match your search criteria. Try adjusting your filters or search query."
                : "There are no bookings in this category. Create a new booking to get started."}
            </Typography>
            <AwsButton
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenCreateDialog}
              sx={{ mt: 2 }}
            >
              Create Booking
            </AwsButton>
          </Box>
        </AwsCard>
      )}

      {/* Table View */}
      {!loading && filteredBookings.length > 0 && viewMode === "table" && (
        <AwsTable>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Booking ID</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Service</TableCell>
                <TableCell>Robot</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow
                  key={booking.id}
                  hover
                  onClick={() => handleViewBooking(booking.id)}
                >
                  <TableCell>{booking.id}</TableCell>
                  <TableCell>{booking.client}</TableCell>
                  <TableCell>{booking.location}</TableCell>
                  <TableCell>{booking.service}</TableCell>
                  <TableCell>{booking.robot}</TableCell>
                  <TableCell>{booking.dueDate}</TableCell>
                  <TableCell>
                    <AwsChip
                      size="small"
                      label={booking.status}
                      color={getStatusColor(booking.status)}
                    />
                  </TableCell>
                  <TableCell>
                    <AwsChip
                      size="small"
                      label={booking.priority}
                      color={getPriorityColor(booking.priority)}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Tooltip title="View Details">
                        <AwsIconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewBooking(booking.id);
                          }}
                        >
                          <ViewIcon fontSize="small" />
                        </AwsIconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <AwsIconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle edit
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </AwsIconButton>
                      </Tooltip>
                      <Tooltip title="More Options">
                        <AwsIconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle more options
                          }}
                        >
                          <MoreIcon fontSize="small" />
                        </AwsIconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </AwsTable>
      )}

      {/* Grid View */}
      {!loading && filteredBookings.length > 0 && viewMode === "grid" && (
        <Grid container spacing={3}>
          {filteredBookings.map((booking) => (
            <Grid item xs={12} sm={6} md={4} key={booking.id}>
              <AwsCard>
                <AwsCardActionArea
                  onClick={() => handleViewBooking(booking.id)}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    width="100%"
                    mb={1}
                  >
                    <AwsCardCategory>{booking.service}</AwsCardCategory>
                    <Box display="flex" gap={0.5}>
                      <AwsChip
                        size="small"
                        label={booking.status}
                        color={getStatusColor(booking.status)}
                      />
                      <AwsChip
                        size="small"
                        label={booking.priority}
                        color={getPriorityColor(booking.priority)}
                      />
                    </Box>
                  </Box>
                  <AwsCardTitle>{booking.client}</AwsCardTitle>
                  <AwsCardDescription>{booking.location}</AwsCardDescription>
                  <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                    <Box display="flex" alignItems="center">
                      <RobotIcon
                        sx={{ fontSize: 16, color: "#545b64", mr: 0.5 }}
                      />
                      <Typography variant="body2" color="textSecondary">
                        {booking.robot}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <ScheduleIcon
                        sx={{ fontSize: 16, color: "#545b64", mr: 0.5 }}
                      />
                      <Typography variant="body2" color="textSecondary">
                        Due: {booking.dueDate}
                      </Typography>
                    </Box>
                  </Box>
                  {booking.completionPercentage !== undefined && (
                    <Box width="100%" mb={2}>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={0.5}
                      >
                        <Typography variant="caption" color="textSecondary">
                          Completion
                        </Typography>
                        <Typography variant="caption" fontWeight={500}>
                          {booking.completionPercentage}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={booking.completionPercentage}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          bgcolor: "#eaeded",
                          "& .MuiLinearProgress-bar": {
                            bgcolor:
                              booking.completionPercentage > 70
                                ? "#1d8102"
                                : booking.completionPercentage > 40
                                ? "#ff9900"
                                : "#d13212",
                            borderRadius: 3,
                          },
                        }}
                      />
                    </Box>
                  )}
                  <AwsCardArrow className="aws-card-arrow">
                    <Typography
                      variant="body2"
                      color="primary"
                      fontWeight={500}
                      mr={0.5}
                    >
                      View Details
                    </Typography>
                    <NavigateNextIcon />
                  </AwsCardArrow>
                </AwsCardActionArea>
              </AwsCard>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Pagination */}
      {!loading && filteredBookings.length > 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 3,
            pt: 2,
            borderTop: "1px solid #eaeded",
          }}
        >
          <Typography variant="body2" color="textSecondary">
            Showing {filteredBookings.length} of {bookings.length} bookings
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <AwsButton disabled sx={{ minWidth: "auto", px: 1 }}>
              Previous
            </AwsButton>
            <AwsButton variant="contained" sx={{ minWidth: "auto", px: 1.5 }}>
              1
            </AwsButton>
            <AwsButton disabled sx={{ minWidth: "auto", px: 1 }}>
              Next
            </AwsButton>
          </Box>
        </Box>
      )}

      {/* Create Booking Dialog */}
      <Dialog
        open={openCreateDialog}
        onClose={handleCloseCreateDialog}
        maxWidth="md"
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
          Create New Booking
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="client-label">Client</InputLabel>
                <Select labelId="client-label" label="Client">
                  <MenuItem value="">Select Client</MenuItem>
                  <MenuItem value="CL-001">JFK International Airport</MenuItem>
                  <MenuItem value="CL-002">Grand Central Station</MenuItem>
                  <MenuItem value="CL-003">Skyline Tower</MenuItem>
                  <MenuItem value="CL-004">Newark Liberty Airport</MenuItem>
                  <MenuItem value="CL-005">Empire State Building</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="location-label">Location</InputLabel>
                <Select labelId="location-label" label="Location">
                  <MenuItem value="">Select Location</MenuItem>
                  <MenuItem value="LOC-001">Terminal 4, Level 2</MenuItem>
                  <MenuItem value="LOC-002">Main Concourse</MenuItem>
                  <MenuItem value="LOC-003">Terminal B</MenuItem>
                  <MenuItem value="LOC-004">Observation Deck</MenuItem>
                  <MenuItem value="LOC-005">Food Court</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="service-label">Service</InputLabel>
                <Select labelId="service-label" label="Service">
                  <MenuItem value="">Select Service</MenuItem>
                  <MenuItem value="Terminal Cleaning">
                    Terminal Cleaning
                  </MenuItem>
                  <MenuItem value="Platform Sanitization">
                    Platform Sanitization
                  </MenuItem>
                  <MenuItem value="Lobby Deep Clean">Lobby Deep Clean</MenuItem>
                  <MenuItem value="Bathroom Sanitization">
                    Bathroom Sanitization
                  </MenuItem>
                  <MenuItem value="Glass Cleaning">Glass Cleaning</MenuItem>
                  <MenuItem value="Floor Cleaning">Floor Cleaning</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="robot-label">Robot</InputLabel>
                <Select labelId="robot-label" label="Robot">
                  <MenuItem value="">Select Robot</MenuItem>
                  <MenuItem value="HC-X12">HyperClean X12</MenuItem>
                  <MenuItem value="SB-T8">SaniBot T8</MenuItem>
                  <MenuItem value="HC-X15">HyperClean X15</MenuItem>
                  <MenuItem value="GC-G5">GlassClean G5</MenuItem>
                  <MenuItem value="FM-F3">FloorMaster F3</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="normal"
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="normal"
                label="Due Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="priority-label">Priority</InputLabel>
                <Select labelId="priority-label" label="Priority">
                  <MenuItem value="">Select Priority</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="status-label">Status</InputLabel>
                <Select labelId="status-label" label="Status">
                  <MenuItem value="">Select Status</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Scheduled">Scheduled</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                margin="normal"
                label="Notes"
                multiline
                rows={4}
                placeholder="Enter any additional notes or instructions..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "#f8f8f8" }}>
          <AwsButton onClick={handleCloseCreateDialog}>Cancel</AwsButton>
          <AwsButton
            variant="contained"
            onClick={handleCreateBooking}
            startIcon={<AddIcon />}
          >
            Create Booking
          </AwsButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingsScreen;
