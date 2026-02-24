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
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton,
  useTheme,
  Paper,
  CardActionArea,
  styled,
  useMediaQuery,
} from "@mui/material";
import { FixedSizeList } from "react-window";
import {
  SmartToy as RobotIcon,
  Assignment as BookingIcon,
  Business as ClientIcon,
  Map as LocationIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
  ArrowForward as ArrowIcon,
  Speed as SpeedIcon,
  Battery90 as BatteryIcon,
  Schedule as ScheduleIcon,
  Timelapse as TimelapseIcon,
  NavigateNext as NavigateNextIcon,
} from "@mui/icons-material";
import { useContext } from "react";
import AppContext from "../contexts/AppContext";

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

const AwsCardActionArea = styled(CardActionArea)(({ theme }) => ({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: theme.spacing(2.5),
  position: "relative",
  height: "100%", // Ensure full height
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

const AwsViewAllButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontSize: "0.875rem",
  color: "#0073bb", // AWS blue
  padding: theme.spacing(0.5, 1),
  minWidth: "auto",
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.05)",
  },
  "& .MuiButton-endIcon": {
    marginLeft: 4,
    transition: "transform 0.2s ease-in-out",
  },
  "&:hover .MuiButton-endIcon": {
    transform: "translateX(2px)",
  },
}));

// Consistent height list container
const AwsListContainer = styled(Box)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
}));

const AwsListItem = styled(ListItem)(({ theme, status }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Operational":
      case "Completed":
        return "#1d8102"; // AWS green
      case "Warning":
      case "Pending":
      case "In Progress":
        return "#ff9900"; // AWS orange
      case "Critical":
        return "#d13212"; // AWS red
      default:
        return "#545b64"; // AWS grey
    }
  };

  return {
    marginBottom: theme.spacing(2),
    padding: theme.spacing(2),
    borderRadius: "8px",
    backgroundColor: "#f8f8f8",
    border: "1px solid #eaeded",
    transition: "all 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
      borderColor: getStatusColor(status),
    },
    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(1.5),
    },
    "&:last-child": {
      marginBottom: 0,
    },
  };
});

// AWS-style summary card component with perfect symmetrical alignment
const AwsSummaryCard = React.memo(({ title, total, icon, chips, category }) => {
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <AwsCard
      isactive={isHovered ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ display: "flex", flexDirection: "column" }}
    >
      <AwsCardActionArea>
        <AwsCardCategory>{category}</AwsCardCategory>
        <AwsCardTitle>{title}</AwsCardTitle>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar
            sx={{
              bgcolor: "rgba(0,115,187,0.1)",
              color: "#0073bb", // AWS blue
              mr: 2,
              width: 40,
              height: 40,
            }}
          >
            {icon}
          </Avatar>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              color: "#232f3e",
              fontSize: "2rem",
            }}
          >
            {total}
          </Typography>
        </Box>
        <Box display="flex" flexWrap="wrap" gap={0.75} width="100%">
          {chips.map((chip, index) => (
            <Chip
              key={index}
              size="small"
              label={chip.label}
              sx={{
                bgcolor: `${chip.color}15`,
                color: chip.color,
                borderRadius: "4px",
                height: 24,
                fontSize: "0.75rem",
                marginBottom: "4px",
                fontWeight: 500,
              }}
            />
          ))}
        </Box>
        <AwsCardArrow className="aws-card-arrow" sx={{ mt: 2 }}>
          <Typography
            variant="body2"
            sx={{ color: "#0073bb", mr: 0.5, fontSize: "0.875rem" }}
          >
            View details
          </Typography>
          <NavigateNextIcon fontSize="small" />
        </AwsCardArrow>
      </AwsCardActionArea>
    </AwsCard>
  );
});

// Quick action card with consistent height
const AwsQuickActionCard = React.memo(({ title, icon, category }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <AwsCard
      isactive={isHovered ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ height: "100%" }}
    >
      <AwsCardActionArea>
        <AwsCardCategory>{category}</AwsCardCategory>
        <AwsCardTitle>{title}</AwsCardTitle>
        <Box display="flex" alignItems="center" mb={1}>
          <Avatar
            sx={{
              bgcolor: "rgba(0,115,187,0.1)",
              color: "#0073bb",
              width: 36,
              height: 36,
              mr: 1,
            }}
          >
            {icon}
          </Avatar>
        </Box>
        <AwsCardArrow className="aws-card-arrow" sx={{ mt: "auto" }}>
          <NavigateNextIcon fontSize="small" />
        </AwsCardArrow>
      </AwsCardActionArea>
    </AwsCard>
  );
});

// Main content card with consistent height
const AwsContentCard = styled(AwsCard)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  "& .MuiCardContent-root": {
    padding: theme.spacing(3),
    display: "flex",
    flexDirection: "column",
    height: "100%",
    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(2),
    },
  },
}));

// Main Dashboard component
const DashboardScreen = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const { robots, bookings, clients, locations, loadMoreRobots } =
    useContext(AppContext);

  // Derived state using useMemo to prevent recalculations
  const fleetSummary = useMemo(() => {
    const operational = robots.filter((r) => r.status === "Operational").length;
    const warning = robots.filter((r) => r.status === "Warning").length;
    const critical = robots.filter((r) => r.status === "Critical").length;

    return {
      total: robots.length,
      operational,
      warning,
      critical,
    };
  }, [robots]);

  const bookingSummary = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "Pending").length;
    const inProgress = bookings.filter(
      (b) => b.status === "In Progress"
    ).length;
    const completed = bookings.filter((b) => b.status === "Completed").length;

    return {
      total: bookings.length,
      pending,
      inProgress,
      completed,
    };
  }, [bookings]);

  // Memoize client and location summaries
  const clientSummary = useMemo(
    () => ({
      total: clients.length,
      active: clients.filter((c) => c.status === "Active").length,
      new: clients.filter((c) => c.isNew).length || 3,
    }),
    [clients]
  );

  const locationSummary = useMemo(
    () => ({
      total: locations.length,
      airports: locations.filter((l) => l.type === "Airport").length || 12,
      trainStations:
        locations.filter((l) => l.type === "Train Station").length || 18,
      commercial: locations.filter((l) => l.type === "Commercial").length || 24,
      other:
        locations.filter(
          (l) => !["Airport", "Train Station", "Commercial"].includes(l.type)
        ).length || 10,
    }),
    [locations]
  );

  // Memoize recent bookings and alert robots
  const recentBookings = useMemo(
    () =>
      bookings.slice(0, 3).map((booking) => ({
        id: booking.id,
        client: booking.client,
        service: booking.service,
        status: booking.status,
        robot: booking.robot,
        dueDate: booking.dueDate,
      })),
    [bookings]
  );

  const alertRobots = useMemo(
    () =>
      robots
        .filter(
          (robot) => robot.status === "Warning" || robot.status === "Critical"
        )
        .slice(0, 3)
        .map((robot) => ({
          id: robot.id,
          name: robot.name,
          location: robot.location?.name || "Unknown",
          status: robot.status,
          issue:
            robot.status === "Critical"
              ? "Battery failure"
              : "Maintenance required",
          healthScore: robot.healthScore,
        })),
    [robots]
  );

  // Memoize helper functions
  const getStatusColor = useCallback((status) => {
    switch (status) {
      case "Operational":
      case "Completed":
        return "#1d8102"; // AWS green
      case "Warning":
      case "Pending":
      case "In Progress":
        return "#ff9900"; // AWS orange
      case "Critical":
        return "#d13212"; // AWS red
      default:
        return "#545b64"; // AWS grey
    }
  }, []);

  // Memoize card data for summary cards
  const summaryCardData = useMemo(
    () => [
      {
        title: "Robot Fleet",
        category: "Robotics",
        total: fleetSummary.total,
        icon: <RobotIcon />,
        chips: [
          {
            label: `${fleetSummary.operational} Operational`,
            color: "#1d8102", // AWS green
          },
          {
            label: `${fleetSummary.warning} Warning`,
            color: "#ff9900", // AWS orange
          },
          {
            label: `${fleetSummary.critical} Critical`,
            color: "#d13212", // AWS red
          },
        ],
      },
      {
        title: "Bookings",
        category: "Services",
        total: bookingSummary.total,
        icon: <BookingIcon />,
        chips: [
          {
            label: `${bookingSummary.pending} Pending`,
            color: "#ff9900", // AWS orange
          },
          {
            label: `${bookingSummary.inProgress} In Progress`,
            color: "#0073bb", // AWS blue
          },
          {
            label: `${bookingSummary.completed} Completed`,
            color: "#1d8102", // AWS green
          },
        ],
      },
      {
        title: "Clients",
        category: "Management",
        total: clientSummary.total,
        icon: <ClientIcon />,
        chips: [
          {
            label: `${clientSummary.active} Active`,
            color: "#1d8102", // AWS green
          },
          {
            label: `${clientSummary.new} New`,
            color: "#0073bb", // AWS blue
          },
        ],
      },
      {
        title: "Locations",
        category: "Infrastructure",
        total: locationSummary.total,
        icon: <LocationIcon />,
        chips: [
          {
            label: `${locationSummary.airports} Airports`,
            color: "#0073bb", // AWS blue
          },
          {
            label: `${locationSummary.trainStations} Stations`,
            color: "#d13212", // AWS red
          },
          {
            label: `${locationSummary.commercial} Commercial`,
            color: "#ff9900", // AWS orange
          },
        ],
      },
    ],
    [fleetSummary, bookingSummary, clientSummary, locationSummary]
  );

  // Render booking item (memoized)
  const renderBookingItem = useCallback(
    (booking) => (
      <AwsListItem key={booking.id} disablePadding status={booking.status}>
        <ListItemAvatar>
          <Avatar
            sx={{
              bgcolor: `${getStatusColor(booking.status)}15`,
              color: getStatusColor(booking.status),
              width: 40,
              height: 40,
            }}
          >
            <BookingIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color="#232f3e"
                sx={{ fontSize: "1rem" }}
              >
                {booking.client}
              </Typography>
              <Chip
                size="small"
                label={booking.status}
                sx={{
                  bgcolor: `${getStatusColor(booking.status)}15`,
                  color: getStatusColor(booking.status),
                  borderRadius: "4px",
                  height: 24,
                  fontSize: "0.75rem",
                  fontWeight: 500,
                }}
              />
            </Box>
          }
          secondary={
            <>
              <Typography
                variant="body2"
                color="#545b64"
                sx={{ fontSize: "0.875rem" }}
              >
                {booking.service} • {booking.id}
              </Typography>
              <Box display="flex" alignItems="center" mt={1}>
                <Box display="flex" alignItems="center" mr={2}>
                  <RobotIcon
                    sx={{
                      mr: 0.5,
                      color: "#545b64",
                      fontSize: 16,
                    }}
                  />
                  <Typography
                    variant="body2"
                    color="#545b64"
                    sx={{ fontSize: "0.875rem" }}
                  >
                    {booking.robot}
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <ScheduleIcon
                    sx={{
                      mr: 0.5,
                      color: "#545b64",
                      fontSize: 16,
                    }}
                  />
                  <Typography
                    variant="body2"
                    color="#545b64"
                    sx={{ fontSize: "0.875rem" }}
                  >
                    Due: {booking.dueDate}
                  </Typography>
                </Box>
              </Box>
            </>
          }
        />
        <IconButton
          size="small"
          sx={{
            color: "#0073bb",
            "&:hover": {
              backgroundColor: "rgba(0,115,187,0.05)",
            },
            transition: "all 0.2s ease-in-out",
          }}
        >
          <NavigateNextIcon fontSize="small" />
        </IconButton>
      </AwsListItem>
    ),
    [getStatusColor]
  );

  // Render robot alert item (memoized)
  const renderRobotAlertItem = useCallback(
    (robot) => (
      <AwsListItem key={robot.id} disablePadding status={robot.status}>
        <ListItemAvatar>
          <Avatar
            sx={{
              bgcolor: `${getStatusColor(robot.status)}15`,
              color: getStatusColor(robot.status),
              width: 40,
              height: 40,
            }}
          >
            {robot.status === "Critical" ? <ErrorIcon /> : <WarningIcon />}
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color="#232f3e"
                sx={{ fontSize: "1rem" }}
              >
                {robot.name}
              </Typography>
              <Chip
                size="small"
                label={robot.status}
                sx={{
                  bgcolor: `${getStatusColor(robot.status)}15`,
                  color: getStatusColor(robot.status),
                  borderRadius: "4px",
                  height: 24,
                  fontSize: "0.75rem",
                  fontWeight: 500,
                }}
              />
            </Box>
          }
          secondary={
            <>
              <Typography
                variant="body2"
                color="#545b64"
                sx={{ fontSize: "0.875rem" }}
              >
                {robot.location} • {robot.id}
              </Typography>
              <Box display="flex" alignItems="center" mt={1}>
                <Box width="100%">
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={0.5}
                  >
                    <Typography
                      variant="body2"
                      color="#545b64"
                      sx={{ fontSize: "0.875rem" }}
                    >
                      Health Score
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color={getStatusColor(robot.status)}
                      sx={{ fontSize: "0.875rem" }}
                    >
                      {robot.healthScore}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={robot.healthScore}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: "#eaeded",
                      "& .MuiLinearProgress-bar": {
                        bgcolor: getStatusColor(robot.status),
                      },
                    }}
                  />
                </Box>
              </Box>
            </>
          }
        />
        <IconButton
          size="small"
          sx={{
            color: "#0073bb",
            "&:hover": {
              backgroundColor: "rgba(0,115,187,0.05)",
            },
            transition: "all 0.2s ease-in-out",
          }}
        >
          <NavigateNextIcon fontSize="small" />
        </IconButton>
      </AwsListItem>
    ),
    [getStatusColor]
  );

  // Load more robots when component mounts
  useEffect(() => {
    if (robots.length < 5 && loadMoreRobots) {
      loadMoreRobots();
    }
  }, [robots.length, loadMoreRobots]);

  // Quick actions data with perfect symmetrical alignment
  const quickActions = useMemo(
    () => [
      {
        title: "Schedule Maintenance",
        icon: <ScheduleIcon />,
        category: "Maintenance",
      },
      { title: "Deploy Robot", icon: <RobotIcon />, category: "Operations" },
      { title: "Create Booking", icon: <BookingIcon />, category: "Services" },
      { title: "View Analytics", icon: <SpeedIcon />, category: "Insights" },
    ],
    []
  );

  return (
    <>
      {/* Page Header */}
      <AwsPageHeader>
        <AwsPageTitle>Dashboard</AwsPageTitle>
        <AwsPageDescription>
          Welcome to Hyperliquid Pro by Grimaldi Engineering. Monitor your robot
          fleet, bookings, and operations.
        </AwsPageDescription>
      </AwsPageHeader>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summaryCardData.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <AwsSummaryCard
              title={card.title}
              category={card.category}
              total={card.total}
              icon={card.icon}
              chips={card.chips}
            />
          </Grid>
        ))}
      </Grid>

      {/* Main Dashboard Content */}
      <Grid container spacing={3} sx={{ height: "auto" }}>
        {/* Recent Bookings */}
        <Grid item xs={12} md={6} sx={{ display: "flex" }}>
          <AwsContentCard sx={{ width: "100%" }}>
            <CardContent>
              <AwsSectionHeader>
                <AwsSectionTitle>Recent Bookings</AwsSectionTitle>
                <AwsViewAllButton
                  endIcon={<NavigateNextIcon fontSize="small" />}
                  size="small"
                  onClick={() => console.log("View all bookings")}
                >
                  View All
                </AwsViewAllButton>
              </AwsSectionHeader>
              <Divider sx={{ mb: 2 }} />
              <AwsListContainer>
                <List disablePadding>
                  {recentBookings.map(renderBookingItem)}
                </List>
              </AwsListContainer>
            </CardContent>
          </AwsContentCard>
        </Grid>

        {/* Robots Requiring Attention */}
        <Grid item xs={12} md={6} sx={{ display: "flex" }}>
          <AwsContentCard sx={{ width: "100%" }}>
            <CardContent>
              <AwsSectionHeader>
                <AwsSectionTitle>Robots Requiring Attention</AwsSectionTitle>
                <AwsViewAllButton
                  endIcon={<NavigateNextIcon fontSize="small" />}
                  size="small"
                  onClick={() => console.log("View all alerts")}
                >
                  View All
                </AwsViewAllButton>
              </AwsSectionHeader>
              <Divider sx={{ mb: 2 }} />
              <AwsListContainer>
                <List disablePadding>
                  {alertRobots.map(renderRobotAlertItem)}
                </List>
              </AwsListContainer>
            </CardContent>
          </AwsContentCard>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12}>
          <AwsContentCard>
            <CardContent>
              <AwsSectionHeader>
                <AwsSectionTitle>Quick Actions</AwsSectionTitle>
              </AwsSectionHeader>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={3}>
                {quickActions.map((action, index) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={3}
                    key={index}
                    sx={{ display: "flex" }}
                  >
                    <AwsQuickActionCard
                      title={action.title}
                      icon={action.icon}
                      category={action.category}
                    />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </AwsContentCard>
        </Grid>
      </Grid>
    </>
  );
};

export default DashboardScreen;
