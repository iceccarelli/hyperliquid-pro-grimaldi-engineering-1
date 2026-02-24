import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Paper,
  Chip,
  Avatar,
  Button,
  Divider,
  LinearProgress,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Fade,
  Zoom,
  Collapse,
  Popper,
  ClickAwayListener,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  styled,
} from "@mui/material";
import {
  SmartToy as RobotIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Battery90 as BatteryIcon,
  BatteryAlert as BatteryAlertIcon,
  BatteryFull as BatteryFullIcon,
  Speed as SpeedIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  Refresh as RefreshIcon,
  NavigateNext as NavigateNextIcon,
  BarChart as BarChartIcon,
  Build as BuildIcon,
  Sensors as SensorsIcon,
  Route as RouteIcon,
  Bolt as BoltIcon,
  Memory as MemoryIcon,
  Storage as StorageIcon,
  MoreVert as MoreVertIcon,
  Favorite as FavoriteIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Info as InfoIcon,
  Help as HelpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Add as AddIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";

// AWS-style styled components with enhanced hover effects
const AwsPageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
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

// Enhanced AWS-style card with advanced hover effects
const AwsCard = styled(Card)(({ theme, isactive, ishovered }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: "8px",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  boxShadow:
    isactive === "true" || ishovered === "true"
      ? "0 0 0 2px #0073bb, 0 8px 16px rgba(0,0,0,0.1)"
      : "0 1px 2px rgba(0,0,0,0.05)",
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
    "& .aws-card-hover-content": {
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
    transition: "height 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover::before": {
    height: "100%",
  },
  "&:active": {
    transform: "translateY(-1px)",
    boxShadow: "0 0 0 2px #0073bb, 0 4px 8px rgba(0,0,0,0.1)",
  },
}));

const AwsCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  "&:last-child": {
    paddingBottom: theme.spacing(2.5),
  },
}));

const AwsCardCategory = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  color: "#545b64", // AWS text secondary
  marginBottom: theme.spacing(1),
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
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
  lineHeight: 1.5,
}));

const AwsCardArrow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "auto",
  transition:
    "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  opacity: 0.7,
  "& svg": {
    fontSize: "0.875rem",
    color: "#0073bb", // AWS blue
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
}));

// Enhanced AWS-style section header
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

// Enhanced AWS-style button with advanced hover and active states
const AwsButton = styled(Button)(({ theme, variant }) => ({
  textTransform: "none",
  fontWeight: 500,
  borderRadius: "4px",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  padding: theme.spacing(0.75, 1.5),
  ...(variant === "contained" && {
    backgroundColor: "#FF9900", // AWS orange
    color: "#ffffff",
    "&:hover": {
      backgroundColor: "#e88b00",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    },
    "&:active": {
      backgroundColor: "#d47e00",
      transform: "translateY(0)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
  }),
  ...(variant === "outlined" && {
    borderColor: "#0073bb", // AWS blue
    color: "#0073bb",
    "&:hover": {
      borderColor: "#0073bb",
      backgroundColor: "rgba(0,115,187,0.05)",
      transform: "translateY(-1px)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    },
    "&:active": {
      backgroundColor: "rgba(0,115,187,0.1)",
      transform: "translateY(0)",
      boxShadow: "none",
    },
  }),
  ...(variant === "text" && {
    color: "#0073bb", // AWS blue
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.05)",
      transform: "translateY(-1px)",
    },
    "&:active": {
      backgroundColor: "rgba(0,115,187,0.1)",
      transform: "translateY(0)",
    },
  }),
  "& .MuiButton-startIcon": {
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "& .MuiButton-endIcon": {
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover .MuiButton-endIcon": {
    transform: "translateX(2px)",
  },
}));

// Enhanced AWS-style tabs with smooth transitions
const AwsTabs = styled(Tabs)(({ theme }) => ({
  minHeight: 40,
  "& .MuiTabs-indicator": {
    backgroundColor: "#FF9900", // AWS orange
    height: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "& .MuiTabs-flexContainer": {
    borderBottom: "1px solid #eaeded",
  },
}));

const AwsTab = styled(Tab)(({ theme }) => ({
  textTransform: "none",
  minHeight: 40,
  fontWeight: 500,
  color: "#545b64",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&.Mui-selected": {
    color: "#232f3e",
    fontWeight: 600,
  },
  "&:hover": {
    color: "#232f3e",
    backgroundColor: "rgba(234,237,237,0.3)",
  },
}));

// Enhanced AWS-style table
const AwsTable = styled(TableContainer)(({ theme }) => ({
  borderRadius: "8px",
  border: "1px solid #eaeded",
  overflow: "hidden",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  "& .MuiTableCell-head": {
    backgroundColor: "#f8f8f8",
    color: "#232f3e",
    fontWeight: 600,
    fontSize: "0.875rem",
    padding: theme.spacing(1.5, 2),
  },
  "& .MuiTableCell-body": {
    fontSize: "0.875rem",
    color: "#545b64",
    borderBottom: "1px solid #eaeded",
    padding: theme.spacing(1.5, 2),
  },
  "& .MuiTableRow-root": {
    transition: "background-color 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.02)",
    },
  },
}));

// Enhanced AWS-style refresh button with rotation animation
const AwsRefreshButton = styled(IconButton)(({ theme }) => ({
  color: "#0073bb",
  backgroundColor: "rgba(0,115,187,0.05)",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.1)",
    transform: "translateY(-1px)",
  },
  "&:active": {
    backgroundColor: "rgba(0,115,187,0.15)",
    transform: "translateY(0)",
  },
  "& svg": {
    transition: "transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover svg": {
    transform: "rotate(180deg)",
  },
}));

// Enhanced AWS-style metric card with hover effects
const AwsMetricCard = styled(Card)(({ theme, color }) => ({
  height: "100%",
  borderRadius: "8px",
  border: "1px solid #eaeded",
  boxShadow: "none",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  position: "relative",
  overflow: "hidden",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    "&::before": {
      height: "100%",
    },
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "4px",
    height: "0%",
    backgroundColor: color || "#FF9900", // AWS orange by default
    transition: "height 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
}));

const AwsMetricCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  "&:last-child": {
    paddingBottom: theme.spacing(2),
  },
}));

const AwsMetricTitle = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  color: "#545b64",
  fontWeight: 500,
  marginBottom: theme.spacing(0.5),
}));

const AwsMetricValue = styled(Typography)(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 600,
  color: "#232f3e",
  marginBottom: theme.spacing(0.5),
}));

// Enhanced AWS-style tooltip
const AwsTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .MuiTooltip-tooltip`]: {
    backgroundColor: "#232f3e",
    color: "#ffffff",
    fontSize: "0.75rem",
    padding: theme.spacing(1, 1.5),
    borderRadius: "4px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    maxWidth: 220,
  },
  [`& .MuiTooltip-arrow`]: {
    color: "#232f3e",
  },
}));

// Enhanced AWS-style progress bar
const AwsLinearProgress = styled(LinearProgress)(({ theme, color }) => ({
  height: 6,
  borderRadius: 3,
  backgroundColor: "#eaeded",
  "& .MuiLinearProgress-bar": {
    backgroundColor: color,
    transition: "transform 1s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
}));

// Enhanced AWS-style avatar with hover effects
const AwsAvatar = styled(Avatar)(({ theme, bgcolor, color }) => ({
  backgroundColor: bgcolor || "rgba(0,115,187,0.1)",
  color: color || "#0073bb",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
}));

// Enhanced AWS-style chip with hover effects
const AwsChip = styled(Chip)(({ theme, color }) => ({
  borderRadius: "4px",
  height: 24,
  fontSize: "0.75rem",
  fontWeight: 500,
  backgroundColor: `${color}15`,
  color: color,
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: `${color}25`,
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
}));

// Enhanced AWS-style menu with animations
const AwsMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    border: "1px solid #eaeded",
    overflow: "hidden",
  },
  "& .MuiList-root": {
    padding: theme.spacing(1, 0),
  },
  "& .MuiMenuItem-root": {
    fontSize: "0.875rem",
    padding: theme.spacing(1, 2),
    transition: "background-color 0.2s ease",
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.05)",
    },
  },
}));

// Enhanced AWS-style expandable section
const AwsExpandableSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  "& .MuiCollapse-root": {
    transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
}));

const AwsExpandableHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1.5, 2),
  backgroundColor: "#f8f8f8",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: "#f0f0f0",
  },
}));

// RobotDetailScreen component with enhanced AWS-style interactions
const RobotDetailScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { robotId } = useParams();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // Refs for animations
  const refreshButtonRef = useRef(null);

  // State
  const [tabValue, setTabValue] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [robot, setRobot] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    specifications: true,
    sensors: true,
    performance: true,
  });
  const [actionsAnchorEl, setActionsAnchorEl] = useState(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showTooltip, setShowTooltip] = useState({});
  const [expandedRows, setExpandedRows] = useState({});

  // Mock data for robot with enhanced details
  useEffect(() => {
    // Simulate loading data
    setIsLoading(true);
    setTimeout(() => {
      setRobot({
        id: "RBT-001",
        name: "HyperClean X12",
        model: "Cleaning Robot",
        status: "Operational",
        location: "Terminal 1, JFK Airport",
        batteryLevel: 87,
        lastMaintenance: "2025-03-15",
        nextMaintenance: "2025-06-15",
        healthScore: 92,
        deploymentDate: "2024-11-10",
        image: "/assets/robot1.jpg",
        serialNumber: "HC-X12-2024-0042",
        manufacturer: "Grimaldi Robotics",
        firmware: "v3.2.1",
        operatingHours: 1245,
        cleaningArea: "12,500 sq ft",
        cleaningCycles: 187,
        batteryCapacity: "48 kWh",
        chargingTime: "2.5 hours",
        maxSpeed: "3.2 mph",
        tags: ["Airport", "High Traffic", "Premium"],
        capabilities: ["Floor Cleaning", "Sanitization", "Obstacle Avoidance"],
        sensors: [
          {
            name: "LiDAR Navigation",
            status: "Operational",
            lastCalibration: "2025-03-15",
            accuracy: 98,
            description: "High-precision laser-based navigation system",
          },
          {
            name: "Obstacle Detection",
            status: "Operational",
            lastCalibration: "2025-03-15",
            accuracy: 96,
            description:
              "Multi-sensor fusion for obstacle detection and avoidance",
          },
          {
            name: "Dirt Detection",
            status: "Warning",
            lastCalibration: "2025-02-10",
            accuracy: 87,
            description:
              "Advanced optical sensors for dirt and stain detection",
          },
          {
            name: "Surface Recognition",
            status: "Operational",
            lastCalibration: "2025-03-15",
            accuracy: 94,
            description:
              "AI-powered surface type recognition for optimal cleaning",
          },
        ],
        maintenanceHistory: [
          {
            id: "MNT-001",
            date: "2025-03-15",
            type: "Regular Maintenance",
            technician: "John Smith",
            duration: "2.5 hours",
            parts: ["Air Filter", "Cleaning Solution", "Brushes"],
            notes: "Replaced filters and brushes. Updated firmware to v3.2.1.",
          },
          {
            id: "MNT-002",
            date: "2025-01-10",
            type: "Emergency Repair",
            technician: "Sarah Johnson",
            duration: "4 hours",
            parts: ["Right Wheel Motor", "Proximity Sensor"],
            notes: "Fixed right wheel motor. Replaced proximity sensor.",
          },
          {
            id: "MNT-003",
            date: "2024-12-05",
            type: "Regular Maintenance",
            technician: "John Smith",
            duration: "2 hours",
            parts: ["Cleaning Solution"],
            notes: "Cleaned all sensors. Replaced cleaning solution.",
          },
          {
            id: "MNT-004",
            date: "2024-10-20",
            type: "Regular Maintenance",
            technician: "Maria Garcia",
            duration: "2.5 hours",
            parts: ["Air Filter", "Brushes"],
            notes: "Replaced air filter and brushes. Calibrated sensors.",
          },
        ],
        performanceMetrics: {
          cleaningEfficiency: 94,
          batteryEfficiency: 89,
          navigationAccuracy: 97,
          errorRate: 0.5,
          uptime: 98.7,
          dailyOperatingHours: 8.5,
          averageCleaningSpeed: 2.8,
          areaCleanedPerCharge: 4200,
          timeHistory: [
            {
              date: "2025-03-15",
              cleaningEfficiency: 94,
              batteryEfficiency: 89,
              uptime: 98.7,
            },
            {
              date: "2025-03-08",
              cleaningEfficiency: 93,
              batteryEfficiency: 90,
              uptime: 99.1,
            },
            {
              date: "2025-03-01",
              cleaningEfficiency: 92,
              batteryEfficiency: 88,
              uptime: 97.5,
            },
            {
              date: "2025-02-22",
              cleaningEfficiency: 91,
              batteryEfficiency: 87,
              uptime: 98.2,
            },
          ],
        },
        assignedTasks: [
          {
            id: "TSK-001",
            name: "Terminal Floor Cleaning",
            schedule: "Daily, 2:00 AM - 5:00 AM",
            status: "Active",
            priority: "High",
            area: "Main Terminal",
            lastRun: "2025-04-18",
            nextRun: "2025-04-19",
          },
          {
            id: "TSK-002",
            name: "Gate Area Sanitization",
            schedule: "Daily, 10:00 PM - 11:30 PM",
            status: "Active",
            priority: "Medium",
            area: "Gates A1-A12",
            lastRun: "2025-04-18",
            nextRun: "2025-04-19",
          },
          {
            id: "TSK-003",
            name: "Food Court Deep Clean",
            schedule: "Weekly, Sunday 1:00 AM - 4:00 AM",
            status: "Active",
            priority: "Medium",
            area: "Food Court",
            lastRun: "2025-04-14",
            nextRun: "2025-04-21",
          },
          {
            id: "TSK-004",
            name: "Restroom Sanitization",
            schedule: "Daily, 3:00 AM - 4:00 AM",
            status: "Inactive",
            priority: "High",
            area: "Main Terminal Restrooms",
            lastRun: "2025-04-10",
            nextRun: "N/A",
          },
        ],
        alerts: [
          {
            id: "ALT-001",
            type: "Warning",
            message: "Dirt detection sensor requires calibration",
            timestamp: "2025-04-15 08:23:15",
            acknowledged: false,
          },
          {
            id: "ALT-002",
            type: "Info",
            message: "Firmware update v3.2.2 available",
            timestamp: "2025-04-17 14:05:32",
            acknowledged: true,
          },
        ],
      });
      setIsLoading(false);
    }, 1000);
  }, [robotId]);

  // Handle tab change with animation
  const handleTabChange = (event, newValue) => {
    setIsLoading(true);
    setTabValue(newValue);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  // Handle refresh with rotation animation
  const handleRefresh = () => {
    setIsLoading(true);

    // Animate the refresh icon
    if (refreshButtonRef.current) {
      refreshButtonRef.current.style.transform = "rotate(360deg)";
    }

    setTimeout(() => {
      setIsLoading(false);
      // Reset the refresh icon animation
      if (refreshButtonRef.current) {
        refreshButtonRef.current.style.transform = "rotate(0deg)";
      }
    }, 1000);
  };

  // Handle edit robot
  const handleEditRobot = () => {
    navigate(`/robots/${robotId}/edit`);
  };

  // Handle delete robot with confirmation
  const handleDeleteClick = () => {
    setShowConfirmDelete(true);
  };

  const handleConfirmDelete = () => {
    // Show deletion animation
    setIsLoading(true);
    setTimeout(() => {
      navigate("/robots");
    }, 500);
  };

  const handleCancelDelete = () => {
    setShowConfirmDelete(false);
  };

  // Handle back with animation
  const handleBack = () => {
    navigate("/robots");
  };

  // Handle card hover
  const handleCardHover = (cardId) => {
    setHoveredCardId(cardId);
  };

  const handleCardLeave = () => {
    setHoveredCardId(null);
  };

  // Handle section expand/collapse
  const handleToggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Handle actions menu
  const handleActionsClick = (event) => {
    setActionsAnchorEl(event.currentTarget);
  };

  const handleActionsClose = () => {
    setActionsAnchorEl(null);
  };

  // Handle tooltip display
  const handleTooltipOpen = (id) => {
    setShowTooltip((prev) => ({ ...prev, [id]: true }));
  };

  const handleTooltipClose = (id) => {
    setShowTooltip((prev) => ({ ...prev, [id]: false }));
  };

  // Handle row expansion
  const handleRowExpand = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Get status color
  const getStatusColor = (status) => {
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

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "Operational":
        return <CheckIcon />;
      case "Warning":
        return <WarningIcon />;
      case "Critical":
        return <ErrorIcon />;
      default:
        return <RobotIcon />;
    }
  };

  // Get battery icon based on level
  const getBatteryIcon = (level) => {
    if (level < 20) {
      return <BatteryAlertIcon sx={{ color: "#d13212" }} />;
    } else if (level < 50) {
      return <BatteryIcon sx={{ color: "#ff9900" }} />;
    } else {
      return <BatteryFullIcon sx={{ color: "#1d8102" }} />;
    }
  };

  // Loading state with AWS-style animation
  if (isLoading || !robot) {
    return (
      <AwsPageContainer>
        <Box display="flex" alignItems="center" mb={4}>
          <AwsButton
            variant="text"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mr: 2 }}
          >
            Back to Robots
          </AwsButton>
          <AwsPageTitle>Robot Details</AwsPageTitle>
        </Box>
        <Box mb={3}>
          <AwsLinearProgress
            color="#0073bb"
            sx={{
              height: 4,
              borderRadius: 2,
            }}
          />
        </Box>
        <Fade in={true} timeout={500}>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={6}
          >
            <AwsAvatar sx={{ width: 60, height: 60, mb: 2 }}>
              <RobotIcon sx={{ fontSize: 32 }} />
            </AwsAvatar>
            <Typography variant="h6" color="#232f3e" gutterBottom>
              Loading robot details...
            </Typography>
            <Typography variant="body2" color="#545b64" align="center">
              This may take a few moments
            </Typography>
          </Box>
        </Fade>
      </AwsPageContainer>
    );
  }

  return (
    <AwsPageContainer>
      {/* Page Header */}
      <AwsPageHeader>
        <Box display="flex" alignItems="center" mb={2}>
          <AwsButton
            variant="text"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mr: 2 }}
          >
            Back to Robots
          </AwsButton>
          <AwsChip
            size="small"
            label={robot.status}
            color={getStatusColor(robot.status)}
            icon={
              <Box
                component="span"
                sx={{
                  display: "flex",
                  "& svg": {
                    fontSize: "0.875rem",
                    color: getStatusColor(robot.status),
                    mr: 0.5,
                  },
                }}
              >
                {getStatusIcon(robot.status)}
              </Box>
            }
          />

          {/* Alert badge if there are unacknowledged alerts */}
          {robot.alerts &&
            robot.alerts.some((alert) => !alert.acknowledged) && (
              <AwsTooltip
                title={`${
                  robot.alerts.filter((alert) => !alert.acknowledged).length
                } unacknowledged alerts`}
                arrow
                placement="top"
              >
                <Chip
                  size="small"
                  icon={<WarningIcon fontSize="small" />}
                  label={
                    robot.alerts.filter((alert) => !alert.acknowledged).length
                  }
                  sx={{
                    ml: 1,
                    backgroundColor: "#ff9900",
                    color: "white",
                    height: 24,
                    "& .MuiChip-icon": {
                      color: "white",
                    },
                  }}
                />
              </AwsTooltip>
            )}
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
        >
          <Box mb={isMobile ? 2 : 0}>
            <AwsPageTitle>{robot.name}</AwsPageTitle>
            <AwsPageDescription>
              {robot.model} • ID: {robot.id} • {robot.location}
            </AwsPageDescription>
          </Box>
          <Box display="flex" gap={1}>
            <AwsButton
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={handleEditRobot}
            >
              Edit
            </AwsButton>
            <AwsButton
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDeleteClick}
              sx={{
                borderColor: "#d13212",
                color: "#d13212",
                "&:hover": {
                  borderColor: "#d13212",
                  backgroundColor: "rgba(209,50,18,0.05)",
                },
              }}
            >
              Delete
            </AwsButton>
            <AwsTooltip title="More actions" arrow placement="top">
              <IconButton
                onClick={handleActionsClick}
                sx={{
                  color: "#0073bb",
                  backgroundColor: "rgba(0,115,187,0.05)",
                  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                  "&:hover": {
                    backgroundColor: "rgba(0,115,187,0.1)",
                  },
                }}
              >
                <MoreVertIcon />
              </IconButton>
            </AwsTooltip>
            <AwsMenu
              anchorEl={actionsAnchorEl}
              open={Boolean(actionsAnchorEl)}
              onClose={handleActionsClose}
              TransitionComponent={Fade}
              TransitionProps={{ timeout: 200 }}
              PaperProps={{
                elevation: 3,
                sx: { borderRadius: "8px", mt: 1 },
              }}
            >
              <MenuItem onClick={handleActionsClose}>
                <FavoriteIcon
                  fontSize="small"
                  sx={{ mr: 1.5, color: "#0073bb" }}
                />
                Add to Favorites
              </MenuItem>
              <MenuItem onClick={handleActionsClose}>
                <ShareIcon
                  fontSize="small"
                  sx={{ mr: 1.5, color: "#0073bb" }}
                />
                Share Robot Details
              </MenuItem>
              <MenuItem onClick={handleActionsClose}>
                <DownloadIcon
                  fontSize="small"
                  sx={{ mr: 1.5, color: "#0073bb" }}
                />
                Export Data
              </MenuItem>
              <MenuItem onClick={handleActionsClose}>
                <PrintIcon
                  fontSize="small"
                  sx={{ mr: 1.5, color: "#0073bb" }}
                />
                Print Details
              </MenuItem>
            </AwsMenu>
            <AwsTooltip title="Refresh data" arrow placement="top">
              <AwsRefreshButton onClick={handleRefresh} size="small">
                <RefreshIcon ref={refreshButtonRef} />
              </AwsRefreshButton>
            </AwsTooltip>
          </Box>
        </Box>
      </AwsPageHeader>

      {/* Delete Confirmation Dialog */}
      {showConfirmDelete && (
        <Fade in={showConfirmDelete} timeout={200}>
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 1300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Zoom in={showConfirmDelete} timeout={300}>
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: "8px",
                  maxWidth: 400,
                  width: "100%",
                  mx: 2,
                }}
              >
                <Typography
                  variant="h6"
                  color="#d13212"
                  gutterBottom
                  fontWeight={600}
                >
                  Delete Robot?
                </Typography>
                <Typography variant="body2" color="#545b64" paragraph>
                  Are you sure you want to delete <strong>{robot.name}</strong>?
                  This action cannot be undone and all associated data will be
                  permanently removed.
                </Typography>
                <Box display="flex" justifyContent="flex-end" gap={1} mt={2}>
                  <AwsButton variant="outlined" onClick={handleCancelDelete}>
                    Cancel
                  </AwsButton>
                  <AwsButton
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={handleConfirmDelete}
                    sx={{
                      backgroundColor: "#d13212",
                      "&:hover": {
                        backgroundColor: "#b92d10",
                      },
                    }}
                  >
                    Delete
                  </AwsButton>
                </Box>
              </Paper>
            </Zoom>
          </Box>
        </Fade>
      )}

      {/* Alerts Section (if there are alerts) */}
      {robot.alerts && robot.alerts.length > 0 && (
        <Box mb={4}>
          <Fade in={true} timeout={500}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: "8px",
                border: "1px solid",
                borderColor: "#ff9900",
                backgroundColor: "rgba(255,153,0,0.05)",
              }}
            >
              <Box display="flex" alignItems="flex-start">
                <WarningIcon sx={{ color: "#ff9900", mr: 2, mt: 0.5 }} />
                <Box>
                  <Typography
                    variant="subtitle1"
                    fontWeight={600}
                    color="#232f3e"
                    gutterBottom
                  >
                    Alerts
                  </Typography>
                  {robot.alerts.map((alert, index) => (
                    <Box
                      key={alert.id}
                      sx={{
                        mb: index < robot.alerts.length - 1 ? 1 : 0,
                        opacity: alert.acknowledged ? 0.7 : 1,
                      }}
                    >
                      <Typography variant="body2" color="#545b64">
                        <Box
                          component="span"
                          sx={{
                            color:
                              alert.type === "Warning" ? "#ff9900" : "#0073bb",
                            fontWeight: 600,
                          }}
                        >
                          {alert.type}:
                        </Box>{" "}
                        {alert.message} - {alert.timestamp}
                        {!alert.acknowledged && (
                          <AwsButton
                            variant="text"
                            size="small"
                            sx={{ ml: 1, p: "2px 8px", fontSize: "0.75rem" }}
                          >
                            Acknowledge
                          </AwsButton>
                        )}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Paper>
          </Fade>
        </Box>
      )}

      {/* Key Metrics */}
      <Box mb={4}>
        <AwsSectionHeader>
          <AwsSectionTitle>Key Metrics</AwsSectionTitle>
        </AwsSectionHeader>
        <Grid container spacing={3}>
          {/* Health Score */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard color={getStatusColor(robot.status)}>
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <SpeedIcon
                    sx={{
                      color: getStatusColor(robot.status),
                      mr: 1,
                      fontSize: 20,
                    }}
                  />
                  <AwsMetricTitle>Health Score</AwsMetricTitle>
                </Box>
                <AwsMetricValue sx={{ color: getStatusColor(robot.status) }}>
                  {robot.healthScore}%
                </AwsMetricValue>
                <AwsLinearProgress
                  variant="determinate"
                  value={robot.healthScore}
                  color={getStatusColor(robot.status)}
                />
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>

          {/* Battery Level */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard
              color={
                robot.batteryLevel > 70
                  ? "#1d8102"
                  : robot.batteryLevel > 30
                  ? "#ff9900"
                  : "#d13212"
              }
            >
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <Box
                    sx={{
                      color:
                        robot.batteryLevel > 70
                          ? "#1d8102"
                          : robot.batteryLevel > 30
                          ? "#ff9900"
                          : "#d13212",
                      mr: 1,
                    }}
                  >
                    {getBatteryIcon(robot.batteryLevel)}
                  </Box>
                  <AwsMetricTitle>Battery Level</AwsMetricTitle>
                </Box>
                <AwsMetricValue
                  sx={{
                    color:
                      robot.batteryLevel > 70
                        ? "#1d8102"
                        : robot.batteryLevel > 30
                        ? "#ff9900"
                        : "#d13212",
                  }}
                >
                  {robot.batteryLevel}%
                </AwsMetricValue>
                <AwsLinearProgress
                  variant="determinate"
                  value={robot.batteryLevel}
                  color={
                    robot.batteryLevel > 70
                      ? "#1d8102"
                      : robot.batteryLevel > 30
                      ? "#ff9900"
                      : "#d13212"
                  }
                />
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>

          {/* Operating Hours */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard color="#0073bb">
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <ScheduleIcon
                    sx={{ color: "#0073bb", mr: 1, fontSize: 20 }}
                  />
                  <AwsMetricTitle>Operating Hours</AwsMetricTitle>
                </Box>
                <AwsMetricValue>{robot.operatingHours}</AwsMetricValue>
                <Typography variant="body2" color="#545b64" fontSize="0.75rem">
                  Since deployment
                </Typography>
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>

          {/* Cleaning Cycles */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard color="#0073bb">
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <RouteIcon sx={{ color: "#0073bb", mr: 1, fontSize: 20 }} />
                  <AwsMetricTitle>Cleaning Cycles</AwsMetricTitle>
                </Box>
                <AwsMetricValue>{robot.cleaningCycles}</AwsMetricValue>
                <Typography variant="body2" color="#545b64" fontSize="0.75rem">
                  Total completed
                </Typography>
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>

          {/* Cleaning Area */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard color="#0073bb">
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <LocationIcon
                    sx={{ color: "#0073bb", mr: 1, fontSize: 20 }}
                  />
                  <AwsMetricTitle>Cleaning Area</AwsMetricTitle>
                </Box>
                <AwsMetricValue sx={{ fontSize: "1.2rem" }}>
                  {robot.cleaningArea}
                </AwsMetricValue>
                <Typography variant="body2" color="#545b64" fontSize="0.75rem">
                  Total coverage
                </Typography>
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>

          {/* Next Maintenance */}
          <Grid item xs={6} sm={4} md={2}>
            <AwsMetricCard color="#0073bb">
              <AwsMetricCardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <BuildIcon sx={{ color: "#0073bb", mr: 1, fontSize: 20 }} />
                  <AwsMetricTitle>Next Maintenance</AwsMetricTitle>
                </Box>
                <AwsMetricValue sx={{ fontSize: "1.2rem" }}>
                  {robot.nextMaintenance}
                </AwsMetricValue>
                <Typography variant="body2" color="#545b64" fontSize="0.75rem">
                  Scheduled date
                </Typography>
              </AwsMetricCardContent>
            </AwsMetricCard>
          </Grid>
        </Grid>
      </Box>

      {/* Tabs */}
      <Box mb={3}>
        <AwsTabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : "off"}
        >
          <AwsTab label="Overview" />
          <AwsTab label="Specifications" />
          <AwsTab label="Maintenance History" />
          <AwsTab label="Performance" />
          <AwsTab label="Assigned Tasks" />
        </AwsTabs>
      </Box>

      {/* Tab Content */}
      <Box>
        {/* Overview Tab */}
        {tabValue === 0 && (
          <Fade in={tabValue === 0} timeout={300}>
            <Grid container spacing={3}>
              {/* Robot Info */}
              <Grid item xs={12} md={6}>
                <AwsCard
                  onMouseEnter={() => handleCardHover("robot-info")}
                  onMouseLeave={handleCardLeave}
                  ishovered={hoveredCardId === "robot-info" ? "true" : "false"}
                >
                  <AwsCardContent>
                    <AwsCardCategory>Robot Information</AwsCardCategory>
                    <AwsCardTitle>Details</AwsCardTitle>
                    <Box mt={2}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Model
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.model}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Serial Number
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.serialNumber}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Manufacturer
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.manufacturer}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Firmware Version
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.firmware}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Deployment Date
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.deploymentDate}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Current Location
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.location}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>

                    {/* Tags */}
                    <Box mt={2}>
                      <Typography variant="body2" color="#545b64" gutterBottom>
                        Tags
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={0.75}>
                        {robot.tags.map((tag, index) => (
                          <Chip
                            key={index}
                            label={tag}
                            size="small"
                            sx={{
                              height: 24,
                              fontSize: "0.75rem",
                              backgroundColor: "rgba(0,0,0,0.05)",
                              color: "#545b64",
                              transition:
                                "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                              "&:hover": {
                                backgroundColor: "rgba(0,0,0,0.1)",
                                transform: "translateY(-1px)",
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </Box>

                    {/* Capabilities */}
                    <Box mt={2}>
                      <Typography variant="body2" color="#545b64" gutterBottom>
                        Capabilities
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={0.75}>
                        {robot.capabilities.map((capability, index) => (
                          <Chip
                            key={index}
                            label={capability}
                            size="small"
                            sx={{
                              height: 24,
                              fontSize: "0.75rem",
                              backgroundColor: "rgba(0,115,187,0.1)",
                              color: "#0073bb",
                              transition:
                                "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                              "&:hover": {
                                backgroundColor: "rgba(0,115,187,0.2)",
                                transform: "translateY(-1px)",
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  </AwsCardContent>
                </AwsCard>
              </Grid>

              {/* Performance Metrics */}
              <Grid item xs={12} md={6}>
                <AwsCard
                  onMouseEnter={() => handleCardHover("performance-metrics")}
                  onMouseLeave={handleCardLeave}
                  ishovered={
                    hoveredCardId === "performance-metrics" ? "true" : "false"
                  }
                >
                  <AwsCardContent>
                    <AwsCardCategory>Performance</AwsCardCategory>
                    <AwsCardTitle>Key Metrics</AwsCardTitle>
                    <Box mt={2}>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Box mb={2}>
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              mb={0.5}
                            >
                              <Typography variant="body2" color="#545b64">
                                Cleaning Efficiency
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="#1d8102"
                              >
                                {robot.performanceMetrics.cleaningEfficiency}%
                              </Typography>
                            </Box>
                            <AwsLinearProgress
                              variant="determinate"
                              value={
                                robot.performanceMetrics.cleaningEfficiency
                              }
                              color="#1d8102"
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Box mb={2}>
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              mb={0.5}
                            >
                              <Typography variant="body2" color="#545b64">
                                Battery Efficiency
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="#0073bb"
                              >
                                {robot.performanceMetrics.batteryEfficiency}%
                              </Typography>
                            </Box>
                            <AwsLinearProgress
                              variant="determinate"
                              value={robot.performanceMetrics.batteryEfficiency}
                              color="#0073bb"
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Box mb={2}>
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              mb={0.5}
                            >
                              <Typography variant="body2" color="#545b64">
                                Navigation Accuracy
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="#0073bb"
                              >
                                {robot.performanceMetrics.navigationAccuracy}%
                              </Typography>
                            </Box>
                            <AwsLinearProgress
                              variant="determinate"
                              value={
                                robot.performanceMetrics.navigationAccuracy
                              }
                              color="#0073bb"
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Error Rate
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.performanceMetrics.errorRate}%
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            gutterBottom
                          >
                            Uptime
                          </Typography>
                          <Typography
                            variant="body1"
                            color="#232f3e"
                            fontWeight={500}
                            gutterBottom
                          >
                            {robot.performanceMetrics.uptime}%
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </AwsCardContent>
                </AwsCard>
              </Grid>

              {/* Recent Maintenance */}
              <Grid item xs={12}>
                <AwsCard
                  onMouseEnter={() => handleCardHover("recent-maintenance")}
                  onMouseLeave={handleCardLeave}
                  ishovered={
                    hoveredCardId === "recent-maintenance" ? "true" : "false"
                  }
                >
                  <AwsCardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Box>
                        <AwsCardCategory>Maintenance</AwsCardCategory>
                        <AwsCardTitle>Recent Maintenance History</AwsCardTitle>
                      </Box>
                      <AwsButton
                        variant="text"
                        endIcon={<NavigateNextIcon />}
                        onClick={() => setTabValue(2)}
                        className="aws-card-hover-content"
                        sx={{
                          opacity:
                            hoveredCardId === "recent-maintenance" ? 1 : 0.7,
                          transition: "opacity 0.3s ease",
                        }}
                      >
                        View All
                      </AwsButton>
                    </Box>
                    <AwsTable>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Technician</TableCell>
                            <TableCell>Duration</TableCell>
                            <TableCell>Notes</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {robot.maintenanceHistory
                            .slice(0, 2)
                            .map((maintenance, index) => (
                              <TableRow
                                key={maintenance.id}
                                sx={{
                                  cursor: "pointer",
                                  "&:hover": {
                                    "& .row-actions": {
                                      opacity: 1,
                                    },
                                  },
                                }}
                                onClick={() => handleRowExpand(maintenance.id)}
                              >
                                <TableCell>{maintenance.date}</TableCell>
                                <TableCell>
                                  <Chip
                                    size="small"
                                    label={maintenance.type}
                                    sx={{
                                      height: 24,
                                      fontSize: "0.75rem",
                                      backgroundColor:
                                        maintenance.type.includes("Emergency")
                                          ? "rgba(209,50,18,0.1)"
                                          : "rgba(0,115,187,0.1)",
                                      color: maintenance.type.includes(
                                        "Emergency"
                                      )
                                        ? "#d13212"
                                        : "#0073bb",
                                    }}
                                  />
                                </TableCell>
                                <TableCell>{maintenance.technician}</TableCell>
                                <TableCell>{maintenance.duration}</TableCell>
                                <TableCell>
                                  <Box
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                  >
                                    <Typography
                                      variant="body2"
                                      noWrap
                                      sx={{ maxWidth: 200 }}
                                    >
                                      {maintenance.notes}
                                    </Typography>
                                    <Box
                                      className="row-actions"
                                      sx={{
                                        opacity: 0,
                                        transition: "opacity 0.25s ease",
                                        display: "flex",
                                        gap: 0.5,
                                      }}
                                    >
                                      <IconButton
                                        size="small"
                                        sx={{ color: "#0073bb" }}
                                      >
                                        <InfoIcon fontSize="small" />
                                      </IconButton>
                                      <IconButton size="small">
                                        {expandedRows[maintenance.id] ? (
                                          <KeyboardArrowUpIcon fontSize="small" />
                                        ) : (
                                          <KeyboardArrowDownIcon fontSize="small" />
                                        )}
                                      </IconButton>
                                    </Box>
                                  </Box>
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </AwsTable>
                  </AwsCardContent>
                </AwsCard>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Specifications Tab */}
        {tabValue === 1 && (
          <Fade in={tabValue === 1} timeout={300}>
            <Grid container spacing={3}>
              {/* Technical Specifications */}
              <Grid item xs={12}>
                <AwsExpandableSection>
                  <AwsExpandableHeader
                    onClick={() => handleToggleSection("specifications")}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      color="#232f3e"
                    >
                      Technical Specifications
                    </Typography>
                    <IconButton size="small">
                      {expandedSections.specifications ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </IconButton>
                  </AwsExpandableHeader>
                  <Collapse in={expandedSections.specifications} timeout={300}>
                    <AwsCard
                      sx={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                    >
                      <AwsCardContent>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <BatteryIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Battery Capacity
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.batteryCapacity}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <BoltIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Charging Time
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.chargingTime}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <SpeedIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Maximum Speed
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.maxSpeed}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <LocationIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Cleaning Area
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.cleaningArea}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <MemoryIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Firmware Version
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.firmware}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" alignItems="center" mb={2}>
                              <AwsAvatar
                                sx={{ width: 36, height: 36, mr: 1.5 }}
                              >
                                <StorageIcon />
                              </AwsAvatar>
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="#545b64"
                                  gutterBottom
                                >
                                  Serial Number
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="#232f3e"
                                  fontWeight={500}
                                >
                                  {robot.serialNumber}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                        </Grid>
                      </AwsCardContent>
                    </AwsCard>
                  </Collapse>
                </AwsExpandableSection>
              </Grid>

              {/* Sensors */}
              <Grid item xs={12}>
                <AwsExpandableSection>
                  <AwsExpandableHeader
                    onClick={() => handleToggleSection("sensors")}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      color="#232f3e"
                    >
                      Sensors & Components
                    </Typography>
                    <IconButton size="small">
                      {expandedSections.sensors ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </IconButton>
                  </AwsExpandableHeader>
                  <Collapse in={expandedSections.sensors} timeout={300}>
                    <AwsCard
                      sx={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                    >
                      <AwsCardContent>
                        <AwsTable>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell>Sensor</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Accuracy</TableCell>
                                <TableCell>Last Calibration</TableCell>
                                <TableCell>Description</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {robot.sensors.map((sensor) => (
                                <TableRow
                                  key={sensor.name}
                                  sx={{
                                    cursor: "pointer",
                                    "&:hover": {
                                      "& .sensor-info": {
                                        opacity: 1,
                                      },
                                    },
                                  }}
                                  onMouseEnter={() =>
                                    handleTooltipOpen(sensor.name)
                                  }
                                  onMouseLeave={() =>
                                    handleTooltipClose(sensor.name)
                                  }
                                >
                                  <TableCell>
                                    <Box display="flex" alignItems="center">
                                      <AwsAvatar
                                        sx={{
                                          width: 28,
                                          height: 28,
                                          mr: 1,
                                          bgcolor: "rgba(0,115,187,0.1)",
                                        }}
                                      >
                                        <SensorsIcon fontSize="small" />
                                      </AwsAvatar>
                                      {sensor.name}
                                    </Box>
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      size="small"
                                      label={sensor.status}
                                      sx={{
                                        height: 24,
                                        fontSize: "0.75rem",
                                        backgroundColor: `${getStatusColor(
                                          sensor.status
                                        )}15`,
                                        color: getStatusColor(sensor.status),
                                      }}
                                      icon={
                                        <Box
                                          component="span"
                                          sx={{
                                            display: "flex",
                                            "& svg": {
                                              fontSize: "0.875rem",
                                              color: getStatusColor(
                                                sensor.status
                                              ),
                                              mr: 0.5,
                                            },
                                          }}
                                        >
                                          {getStatusIcon(sensor.status)}
                                        </Box>
                                      }
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Box display="flex" alignItems="center">
                                      <Box width="60px" mr={1}>
                                        <AwsLinearProgress
                                          variant="determinate"
                                          value={sensor.accuracy}
                                          color={
                                            sensor.accuracy > 90
                                              ? "#1d8102"
                                              : sensor.accuracy > 70
                                              ? "#ff9900"
                                              : "#d13212"
                                          }
                                        />
                                      </Box>
                                      <Typography
                                        variant="body2"
                                        fontWeight={500}
                                      >
                                        {sensor.accuracy}%
                                      </Typography>
                                    </Box>
                                  </TableCell>
                                  <TableCell>
                                    {sensor.lastCalibration}
                                  </TableCell>
                                  <TableCell>
                                    <Box
                                      display="flex"
                                      justifyContent="space-between"
                                      alignItems="center"
                                    >
                                      <Typography
                                        variant="body2"
                                        noWrap
                                        sx={{ maxWidth: 200 }}
                                      >
                                        {sensor.description}
                                      </Typography>
                                      <IconButton
                                        size="small"
                                        className="sensor-info"
                                        sx={{
                                          color: "#0073bb",
                                          opacity: showTooltip[sensor.name]
                                            ? 1
                                            : 0,
                                          transition: "opacity 0.25s ease",
                                        }}
                                      >
                                        <InfoIcon fontSize="small" />
                                      </IconButton>
                                    </Box>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </AwsTable>
                      </AwsCardContent>
                    </AwsCard>
                  </Collapse>
                </AwsExpandableSection>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Maintenance History Tab */}
        {tabValue === 2 && (
          <Fade in={tabValue === 2} timeout={300}>
            <AwsCard>
              <AwsCardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Box>
                    <AwsCardCategory>Maintenance</AwsCardCategory>
                    <AwsCardTitle>Complete Maintenance History</AwsCardTitle>
                  </Box>
                  <AwsButton
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="small"
                  >
                    Schedule Maintenance
                  </AwsButton>
                </Box>
                <AwsTable>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell width="5%"></TableCell>
                        <TableCell>ID</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Technician</TableCell>
                        <TableCell>Duration</TableCell>
                        <TableCell>Notes</TableCell>
                        <TableCell width="10%">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {robot.maintenanceHistory.map((maintenance) => (
                        <React.Fragment key={maintenance.id}>
                          <TableRow
                            sx={{
                              cursor: "pointer",
                              backgroundColor: expandedRows[maintenance.id]
                                ? "rgba(0,115,187,0.02)"
                                : "transparent",
                              "& > td": {
                                borderBottom: expandedRows[maintenance.id]
                                  ? "none"
                                  : "1px solid #eaeded",
                              },
                            }}
                            onClick={() => handleRowExpand(maintenance.id)}
                          >
                            <TableCell>
                              <IconButton size="small">
                                {expandedRows[maintenance.id] ? (
                                  <KeyboardArrowUpIcon fontSize="small" />
                                ) : (
                                  <KeyboardArrowDownIcon fontSize="small" />
                                )}
                              </IconButton>
                            </TableCell>
                            <TableCell>{maintenance.id}</TableCell>
                            <TableCell>{maintenance.date}</TableCell>
                            <TableCell>
                              <Chip
                                size="small"
                                label={maintenance.type}
                                sx={{
                                  height: 24,
                                  fontSize: "0.75rem",
                                  backgroundColor: maintenance.type.includes(
                                    "Emergency"
                                  )
                                    ? "rgba(209,50,18,0.1)"
                                    : "rgba(0,115,187,0.1)",
                                  color: maintenance.type.includes("Emergency")
                                    ? "#d13212"
                                    : "#0073bb",
                                }}
                              />
                            </TableCell>
                            <TableCell>{maintenance.technician}</TableCell>
                            <TableCell>{maintenance.duration}</TableCell>
                            <TableCell>
                              <Typography
                                variant="body2"
                                noWrap
                                sx={{ maxWidth: 200 }}
                              >
                                {maintenance.notes}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Box display="flex" gap={0.5}>
                                <AwsTooltip title="Edit" arrow placement="top">
                                  <IconButton
                                    size="small"
                                    sx={{ color: "#0073bb" }}
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </AwsTooltip>
                                <AwsTooltip
                                  title="Delete"
                                  arrow
                                  placement="top"
                                >
                                  <IconButton
                                    size="small"
                                    sx={{ color: "#d13212" }}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </AwsTooltip>
                              </Box>
                            </TableCell>
                          </TableRow>
                          <TableRow
                            sx={{
                              backgroundColor: "rgba(0,115,187,0.02)",
                              "& > td": {
                                paddingBottom: 2,
                                paddingTop: 0,
                                borderTop: "none",
                              },
                            }}
                          >
                            <TableCell colSpan={8} sx={{ py: 0 }}>
                              <Collapse
                                in={expandedRows[maintenance.id]}
                                timeout="auto"
                                unmountOnExit
                              >
                                <Box py={2} px={3}>
                                  <Typography
                                    variant="subtitle2"
                                    gutterBottom
                                    fontWeight={600}
                                    color="#232f3e"
                                  >
                                    Maintenance Details
                                  </Typography>
                                  <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                      <Typography
                                        variant="body2"
                                        color="#545b64"
                                        gutterBottom
                                      >
                                        Parts Replaced:
                                      </Typography>
                                      <Box
                                        display="flex"
                                        flexWrap="wrap"
                                        gap={0.5}
                                      >
                                        {maintenance.parts.map(
                                          (part, index) => (
                                            <Chip
                                              key={index}
                                              label={part}
                                              size="small"
                                              sx={{
                                                height: 24,
                                                fontSize: "0.75rem",
                                                backgroundColor:
                                                  "rgba(0,0,0,0.05)",
                                                color: "#545b64",
                                              }}
                                            />
                                          )
                                        )}
                                      </Box>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                      <Typography
                                        variant="body2"
                                        color="#545b64"
                                        gutterBottom
                                      >
                                        Notes:
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        color="#232f3e"
                                      >
                                        {maintenance.notes}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                </Box>
                              </Collapse>
                            </TableCell>
                          </TableRow>
                        </React.Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </AwsTable>
              </AwsCardContent>
            </AwsCard>
          </Fade>
        )}

        {/* Performance Tab */}
        {tabValue === 3 && (
          <Fade in={tabValue === 3} timeout={300}>
            <Grid container spacing={3}>
              {/* Performance Metrics */}
              <Grid item xs={12}>
                <AwsExpandableSection>
                  <AwsExpandableHeader
                    onClick={() => handleToggleSection("performance")}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      color="#232f3e"
                    >
                      Performance Metrics
                    </Typography>
                    <IconButton size="small">
                      {expandedSections.performance ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </IconButton>
                  </AwsExpandableHeader>
                  <Collapse in={expandedSections.performance} timeout={300}>
                    <AwsCard
                      sx={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                    >
                      <AwsCardContent>
                        <Grid container spacing={3}>
                          <Grid item xs={12} md={6}>
                            <Box mb={3}>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={0.5}
                              >
                                <Typography variant="body2" color="#545b64">
                                  Cleaning Efficiency
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="#1d8102"
                                >
                                  {robot.performanceMetrics.cleaningEfficiency}%
                                </Typography>
                              </Box>
                              <AwsLinearProgress
                                variant="determinate"
                                value={
                                  robot.performanceMetrics.cleaningEfficiency
                                }
                                color="#1d8102"
                                sx={{ height: 8 }}
                              />
                              <Typography
                                variant="body2"
                                color="#545b64"
                                fontSize="0.75rem"
                                mt={0.5}
                              >
                                Measures how effectively the robot cleans
                                surfaces
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Box mb={3}>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={0.5}
                              >
                                <Typography variant="body2" color="#545b64">
                                  Battery Efficiency
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="#0073bb"
                                >
                                  {robot.performanceMetrics.batteryEfficiency}%
                                </Typography>
                              </Box>
                              <AwsLinearProgress
                                variant="determinate"
                                value={
                                  robot.performanceMetrics.batteryEfficiency
                                }
                                color="#0073bb"
                                sx={{ height: 8 }}
                              />
                              <Typography
                                variant="body2"
                                color="#545b64"
                                fontSize="0.75rem"
                                mt={0.5}
                              >
                                Battery usage efficiency relative to cleaning
                                area
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Box mb={3}>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={0.5}
                              >
                                <Typography variant="body2" color="#545b64">
                                  Navigation Accuracy
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="#0073bb"
                                >
                                  {robot.performanceMetrics.navigationAccuracy}%
                                </Typography>
                              </Box>
                              <AwsLinearProgress
                                variant="determinate"
                                value={
                                  robot.performanceMetrics.navigationAccuracy
                                }
                                color="#0073bb"
                                sx={{ height: 8 }}
                              />
                              <Typography
                                variant="body2"
                                color="#545b64"
                                fontSize="0.75rem"
                                mt={0.5}
                              >
                                Precision of robot's navigation and path
                                planning
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Box mb={3}>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={0.5}
                              >
                                <Typography variant="body2" color="#545b64">
                                  Error Rate
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="#1d8102"
                                >
                                  {robot.performanceMetrics.errorRate}%
                                </Typography>
                              </Box>
                              <AwsLinearProgress
                                variant="determinate"
                                value={robot.performanceMetrics.errorRate}
                                color="#1d8102"
                                sx={{ height: 8 }}
                              />
                              <Typography
                                variant="body2"
                                color="#545b64"
                                fontSize="0.75rem"
                                mt={0.5}
                              >
                                Percentage of operations resulting in errors
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={12}>
                            <Box mb={3}>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={0.5}
                              >
                                <Typography variant="body2" color="#545b64">
                                  Uptime
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="#1d8102"
                                >
                                  {robot.performanceMetrics.uptime}%
                                </Typography>
                              </Box>
                              <AwsLinearProgress
                                variant="determinate"
                                value={robot.performanceMetrics.uptime}
                                color="#1d8102"
                                sx={{ height: 8 }}
                              />
                              <Typography
                                variant="body2"
                                color="#545b64"
                                fontSize="0.75rem"
                                mt={0.5}
                              >
                                Percentage of time the robot is operational and
                                available
                              </Typography>
                            </Box>
                          </Grid>
                        </Grid>

                        {/* Additional Metrics */}
                        <Box mt={3}>
                          <Typography
                            variant="subtitle2"
                            fontWeight={600}
                            color="#232f3e"
                            gutterBottom
                          >
                            Additional Metrics
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={4}>
                              <AwsMetricCard>
                                <AwsMetricCardContent>
                                  <AwsMetricTitle>
                                    Daily Operating Hours
                                  </AwsMetricTitle>
                                  <AwsMetricValue>
                                    {
                                      robot.performanceMetrics
                                        .dailyOperatingHours
                                    }
                                  </AwsMetricValue>
                                  <Typography
                                    variant="body2"
                                    color="#545b64"
                                    fontSize="0.75rem"
                                  >
                                    Average hours per day
                                  </Typography>
                                </AwsMetricCardContent>
                              </AwsMetricCard>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4}>
                              <AwsMetricCard>
                                <AwsMetricCardContent>
                                  <AwsMetricTitle>
                                    Average Cleaning Speed
                                  </AwsMetricTitle>
                                  <AwsMetricValue>
                                    {
                                      robot.performanceMetrics
                                        .averageCleaningSpeed
                                    }{" "}
                                    mph
                                  </AwsMetricValue>
                                  <Typography
                                    variant="body2"
                                    color="#545b64"
                                    fontSize="0.75rem"
                                  >
                                    During operation
                                  </Typography>
                                </AwsMetricCardContent>
                              </AwsMetricCard>
                            </Grid>
                            <Grid item xs={12} sm={6} md={4}>
                              <AwsMetricCard>
                                <AwsMetricCardContent>
                                  <AwsMetricTitle>
                                    Area Cleaned Per Charge
                                  </AwsMetricTitle>
                                  <AwsMetricValue>
                                    {
                                      robot.performanceMetrics
                                        .areaCleanedPerCharge
                                    }{" "}
                                    sq ft
                                  </AwsMetricValue>
                                  <Typography
                                    variant="body2"
                                    color="#545b64"
                                    fontSize="0.75rem"
                                  >
                                    Average coverage
                                  </Typography>
                                </AwsMetricCardContent>
                              </AwsMetricCard>
                            </Grid>
                          </Grid>
                        </Box>

                        {/* Historical Performance */}
                        <Box mt={4}>
                          <Typography
                            variant="subtitle2"
                            fontWeight={600}
                            color="#232f3e"
                            gutterBottom
                          >
                            Historical Performance
                          </Typography>
                          <AwsTable>
                            <Table>
                              <TableHead>
                                <TableRow>
                                  <TableCell>Date</TableCell>
                                  <TableCell>Cleaning Efficiency</TableCell>
                                  <TableCell>Battery Efficiency</TableCell>
                                  <TableCell>Uptime</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {robot.performanceMetrics.timeHistory.map(
                                  (record, index) => (
                                    <TableRow key={index}>
                                      <TableCell>{record.date}</TableCell>
                                      <TableCell>
                                        <Box display="flex" alignItems="center">
                                          <Box width="60px" mr={1}>
                                            <AwsLinearProgress
                                              variant="determinate"
                                              value={record.cleaningEfficiency}
                                              color="#1d8102"
                                            />
                                          </Box>
                                          <Typography
                                            variant="body2"
                                            fontWeight={500}
                                          >
                                            {record.cleaningEfficiency}%
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Box display="flex" alignItems="center">
                                          <Box width="60px" mr={1}>
                                            <AwsLinearProgress
                                              variant="determinate"
                                              value={record.batteryEfficiency}
                                              color="#0073bb"
                                            />
                                          </Box>
                                          <Typography
                                            variant="body2"
                                            fontWeight={500}
                                          >
                                            {record.batteryEfficiency}%
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Box display="flex" alignItems="center">
                                          <Box width="60px" mr={1}>
                                            <AwsLinearProgress
                                              variant="determinate"
                                              value={record.uptime}
                                              color="#1d8102"
                                            />
                                          </Box>
                                          <Typography
                                            variant="body2"
                                            fontWeight={500}
                                          >
                                            {record.uptime}%
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                    </TableRow>
                                  )
                                )}
                              </TableBody>
                            </Table>
                          </AwsTable>
                        </Box>
                      </AwsCardContent>
                    </AwsCard>
                  </Collapse>
                </AwsExpandableSection>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Assigned Tasks Tab */}
        {tabValue === 4 && (
          <Fade in={tabValue === 4} timeout={300}>
            <AwsCard>
              <AwsCardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Box>
                    <AwsCardCategory>Operations</AwsCardCategory>
                    <AwsCardTitle>Assigned Tasks</AwsCardTitle>
                  </Box>
                  <AwsButton variant="contained" startIcon={<AddIcon />}>
                    Assign New Task
                  </AwsButton>
                </Box>
                <AwsTable>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell width="5%"></TableCell>
                        <TableCell>Task ID</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Schedule</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Priority</TableCell>
                        <TableCell>Last Run</TableCell>
                        <TableCell>Next Run</TableCell>
                        <TableCell width="10%">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {robot.assignedTasks.map((task) => (
                        <React.Fragment key={task.id}>
                          <TableRow
                            sx={{
                              cursor: "pointer",
                              backgroundColor: expandedRows[task.id]
                                ? "rgba(0,115,187,0.02)"
                                : "transparent",
                              "& > td": {
                                borderBottom: expandedRows[task.id]
                                  ? "none"
                                  : "1px solid #eaeded",
                              },
                            }}
                            onClick={() => handleRowExpand(task.id)}
                          >
                            <TableCell>
                              <IconButton size="small">
                                {expandedRows[task.id] ? (
                                  <KeyboardArrowUpIcon fontSize="small" />
                                ) : (
                                  <KeyboardArrowDownIcon fontSize="small" />
                                )}
                              </IconButton>
                            </TableCell>
                            <TableCell>{task.id}</TableCell>
                            <TableCell>{task.name}</TableCell>
                            <TableCell>{task.schedule}</TableCell>
                            <TableCell>
                              <Chip
                                size="small"
                                label={task.status}
                                sx={{
                                  height: 24,
                                  fontSize: "0.75rem",
                                  backgroundColor:
                                    task.status === "Active"
                                      ? "rgba(29,129,2,0.1)"
                                      : "rgba(0,0,0,0.05)",
                                  color:
                                    task.status === "Active"
                                      ? "#1d8102"
                                      : "#545b64",
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Chip
                                size="small"
                                label={task.priority}
                                sx={{
                                  height: 24,
                                  fontSize: "0.75rem",
                                  backgroundColor:
                                    task.priority === "High"
                                      ? "rgba(209,50,18,0.1)"
                                      : task.priority === "Medium"
                                      ? "rgba(255,153,0,0.1)"
                                      : "rgba(0,115,187,0.1)",
                                  color:
                                    task.priority === "High"
                                      ? "#d13212"
                                      : task.priority === "Medium"
                                      ? "#ff9900"
                                      : "#0073bb",
                                }}
                              />
                            </TableCell>
                            <TableCell>{task.lastRun}</TableCell>
                            <TableCell>{task.nextRun}</TableCell>
                            <TableCell>
                              <Box display="flex" gap={0.5}>
                                <AwsTooltip title="Edit" arrow placement="top">
                                  <IconButton
                                    size="small"
                                    sx={{ color: "#0073bb" }}
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </AwsTooltip>
                                <AwsTooltip
                                  title="Delete"
                                  arrow
                                  placement="top"
                                >
                                  <IconButton
                                    size="small"
                                    sx={{ color: "#d13212" }}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </AwsTooltip>
                              </Box>
                            </TableCell>
                          </TableRow>
                          <TableRow
                            sx={{
                              backgroundColor: "rgba(0,115,187,0.02)",
                              "& > td": {
                                paddingBottom: 2,
                                paddingTop: 0,
                                borderTop: "none",
                              },
                            }}
                          >
                            <TableCell colSpan={9} sx={{ py: 0 }}>
                              <Collapse
                                in={expandedRows[task.id]}
                                timeout="auto"
                                unmountOnExit
                              >
                                <Box py={2} px={3}>
                                  <Typography
                                    variant="subtitle2"
                                    gutterBottom
                                    fontWeight={600}
                                    color="#232f3e"
                                  >
                                    Task Details
                                  </Typography>
                                  <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                      <Typography
                                        variant="body2"
                                        color="#545b64"
                                        gutterBottom
                                      >
                                        Area:
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        color="#232f3e"
                                        gutterBottom
                                      >
                                        {task.area}
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                      <Typography
                                        variant="body2"
                                        color="#545b64"
                                        gutterBottom
                                      >
                                        Schedule:
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        color="#232f3e"
                                        gutterBottom
                                      >
                                        {task.schedule}
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                      <Box
                                        display="flex"
                                        justifyContent="flex-end"
                                        gap={1}
                                        mt={1}
                                      >
                                        <AwsButton
                                          variant="outlined"
                                          size="small"
                                          startIcon={<ScheduleIcon />}
                                        >
                                          Reschedule
                                        </AwsButton>
                                        {task.status === "Active" ? (
                                          <AwsButton
                                            variant="outlined"
                                            size="small"
                                            color="error"
                                            sx={{
                                              borderColor: "#d13212",
                                              color: "#d13212",
                                              "&:hover": {
                                                borderColor: "#d13212",
                                                backgroundColor:
                                                  "rgba(209,50,18,0.05)",
                                              },
                                            }}
                                          >
                                            Pause Task
                                          </AwsButton>
                                        ) : (
                                          <AwsButton
                                            variant="outlined"
                                            size="small"
                                            sx={{
                                              borderColor: "#1d8102",
                                              color: "#1d8102",
                                              "&:hover": {
                                                borderColor: "#1d8102",
                                                backgroundColor:
                                                  "rgba(29,129,2,0.05)",
                                              },
                                            }}
                                          >
                                            Activate Task
                                          </AwsButton>
                                        )}
                                      </Box>
                                    </Grid>
                                  </Grid>
                                </Box>
                              </Collapse>
                            </TableCell>
                          </TableRow>
                        </React.Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </AwsTable>
              </AwsCardContent>
            </AwsCard>
          </Fade>
        )}
      </Box>
    </AwsPageContainer>
  );
};

export default RobotDetailScreen;
