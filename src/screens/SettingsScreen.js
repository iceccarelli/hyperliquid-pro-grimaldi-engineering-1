import React, { useState, useContext } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Alert,
  useTheme,
} from "@mui/material";
import {
  Settings as SettingsIcon,
  Person as PersonIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Language as LanguageIcon,
  Palette as PaletteIcon,
  Storage as StorageIcon,
  CloudSync as CloudSyncIcon,
  Help as HelpIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import AppContext from "../contexts/AppContext";

const SettingsScreen = () => {
  const theme = useTheme();
  const { currentUser, updateUser } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState("profile");
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    department: currentUser?.department || "",
  });
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    robotAlerts: true,
    bookingReminders: true,
    maintenanceAlerts: true,
    weeklyReports: true,
  });
  const [appSettings, setAppSettings] = useState({
    darkMode: false,
    language: "English",
    dataRefreshInterval: "5 minutes",
    autoLogout: "30 minutes",
  });

  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  const handleProfileDialogOpen = () => {
    setProfileDialogOpen(true);
  };

  const handleProfileDialogClose = () => {
    setProfileDialogOpen(false);
  };

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileUpdate = () => {
    updateUser({
      ...currentUser,
      ...profileData,
    });
    handleProfileDialogClose();
  };

  const handlePasswordDialogOpen = () => {
    setPasswordDialogOpen(true);
  };

  const handlePasswordDialogClose = () => {
    setPasswordDialogOpen(false);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordUpdate = () => {
    // In a real app, you would validate and update the password
    // For this demo, we'll just close the dialog
    handlePasswordDialogClose();
  };

  const handleNotificationChange = (e) => {
    setNotificationSettings({
      ...notificationSettings,
      [e.target.name]: e.target.checked,
    });
  };

  const handleAppSettingChange = (e) => {
    setAppSettings({
      ...appSettings,
      [e.target.name]: e.target.value,
    });
  };

  const handleToggleChange = (e) => {
    setAppSettings({
      ...appSettings,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <Box>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Settings
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage your account settings and preferences
        </Typography>
      </Box>

      {/* Settings Layout */}
      <Grid container spacing={3}>
        {/* Settings Navigation */}
        <Grid item xs={12} md={3}>
          <Card sx={{ mb: { xs: 3, md: 0 } }}>
            <List component="nav" aria-label="settings navigation">
              <ListItem
                button
                selected={activeSection === "profile"}
                onClick={() => handleSectionChange("profile")}
              >
                <ListItemIcon>
                  <PersonIcon
                    color={activeSection === "profile" ? "primary" : "inherit"}
                  />
                </ListItemIcon>
                <ListItemText primary="Profile" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "security"}
                onClick={() => handleSectionChange("security")}
              >
                <ListItemIcon>
                  <SecurityIcon
                    color={activeSection === "security" ? "primary" : "inherit"}
                  />
                </ListItemIcon>
                <ListItemText primary="Security" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "notifications"}
                onClick={() => handleSectionChange("notifications")}
              >
                <ListItemIcon>
                  <NotificationsIcon
                    color={
                      activeSection === "notifications" ? "primary" : "inherit"
                    }
                  />
                </ListItemIcon>
                <ListItemText primary="Notifications" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "appearance"}
                onClick={() => handleSectionChange("appearance")}
              >
                <ListItemIcon>
                  <PaletteIcon
                    color={
                      activeSection === "appearance" ? "primary" : "inherit"
                    }
                  />
                </ListItemIcon>
                <ListItemText primary="Appearance" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "language"}
                onClick={() => handleSectionChange("language")}
              >
                <ListItemIcon>
                  <LanguageIcon
                    color={activeSection === "language" ? "primary" : "inherit"}
                  />
                </ListItemIcon>
                <ListItemText primary="Language" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "data"}
                onClick={() => handleSectionChange("data")}
              >
                <ListItemIcon>
                  <StorageIcon
                    color={activeSection === "data" ? "primary" : "inherit"}
                  />
                </ListItemIcon>
                <ListItemText primary="Data & Storage" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === "help"}
                onClick={() => handleSectionChange("help")}
              >
                <ListItemIcon>
                  <HelpIcon
                    color={activeSection === "help" ? "primary" : "inherit"}
                  />
                </ListItemIcon>
                <ListItemText primary="Help & Support" />
              </ListItem>
            </List>
          </Card>
        </Grid>

        {/* Settings Content */}
        <Grid item xs={12} md={9}>
          <Card>
            <CardContent>
              {/* Profile Settings */}
              {activeSection === "profile" && (
                <Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                  >
                    <Typography variant="h6">Profile Information</Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<EditIcon />}
                      onClick={handleProfileDialogOpen}
                    >
                      Edit Profile
                    </Button>
                  </Box>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={4} md={3}>
                      <Box
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                      >
                        <Avatar
                          src={currentUser?.avatar}
                          alt={currentUser?.name}
                          sx={{ width: 100, height: 100, mb: 2 }}
                        />
                        <Button variant="outlined" size="small">
                          Change Photo
                        </Button>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={8} md={9}>
                      <Box mb={2}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Name
                        </Typography>
                        <Typography variant="body1">
                          {currentUser?.name || "N/A"}
                        </Typography>
                      </Box>
                      <Box mb={2}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Email
                        </Typography>
                        <Typography variant="body1">
                          {currentUser?.email || "N/A"}
                        </Typography>
                      </Box>
                      <Box mb={2}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Phone
                        </Typography>
                        <Typography variant="body1">
                          {currentUser?.phone || "N/A"}
                        </Typography>
                      </Box>
                      <Box mb={2}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Department
                        </Typography>
                        <Typography variant="body1">
                          {currentUser?.department || "N/A"}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="textSecondary">
                          Join Date
                        </Typography>
                        <Typography variant="body1">
                          {currentUser?.joinDate || "N/A"}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* Security Settings */}
              {activeSection === "security" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Security Settings
                  </Typography>

                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Password"
                        secondary="Last changed 30 days ago"
                      />
                      <ListItemSecondaryAction>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={handlePasswordDialogOpen}
                        >
                          Change
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Two-Factor Authentication"
                        secondary="Add an extra layer of security to your account"
                      />
                      <ListItemSecondaryAction>
                        <Switch edge="end" color="primary" />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Login History"
                        secondary="View your recent login activity"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          View
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Session Timeout"
                        secondary="Automatically log out after period of inactivity"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Configure
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Box>
              )}

              {/* Notification Settings */}
              {activeSection === "notifications" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Notification Settings
                  </Typography>

                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    gutterBottom
                    sx={{ mt: 2 }}
                  >
                    Notification Channels
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Email Notifications"
                        secondary="Receive notifications via email"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="emailNotifications"
                          checked={notificationSettings.emailNotifications}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Push Notifications"
                        secondary="Receive notifications in the app"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="pushNotifications"
                          checked={notificationSettings.pushNotifications}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>

                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    gutterBottom
                    sx={{ mt: 3 }}
                  >
                    Notification Types
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Robot Alerts"
                        secondary="Notifications about robot status changes"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="robotAlerts"
                          checked={notificationSettings.robotAlerts}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Booking Reminders"
                        secondary="Reminders about upcoming bookings"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="bookingReminders"
                          checked={notificationSettings.bookingReminders}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Maintenance Alerts"
                        secondary="Notifications about required maintenance"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="maintenanceAlerts"
                          checked={notificationSettings.maintenanceAlerts}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Weekly Reports"
                        secondary="Receive weekly performance reports"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="weeklyReports"
                          checked={notificationSettings.weeklyReports}
                          onChange={handleNotificationChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Box>
              )}

              {/* Appearance Settings */}
              {activeSection === "appearance" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Appearance Settings
                  </Typography>

                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Dark Mode"
                        secondary="Use dark theme throughout the application"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          edge="end"
                          name="darkMode"
                          checked={appSettings.darkMode}
                          onChange={handleToggleChange}
                          color="primary"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Theme Color"
                        secondary="Choose your preferred theme color"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Customize
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Font Size"
                        secondary="Adjust the text size throughout the application"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Adjust
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Box>
              )}

              {/* Language Settings */}
              {activeSection === "language" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Language Settings
                  </Typography>

                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Application Language"
                        secondary="Choose your preferred language"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          English
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Date Format"
                        secondary="Choose your preferred date format"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          MM/DD/YYYY
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Time Format"
                        secondary="Choose your preferred time format"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          12-hour
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Box>
              )}

              {/* Data & Storage Settings */}
              {activeSection === "data" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Data & Storage Settings
                  </Typography>

                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Data Refresh Interval"
                        secondary="How often to refresh data automatically"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          {appSettings.dataRefreshInterval}
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Cache Management"
                        secondary="Manage application cache"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Clear Cache
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Export Data"
                        secondary="Export your data in various formats"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Export
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText
                        primary="Data Backup"
                        secondary="Configure automatic data backups"
                      />
                      <ListItemSecondaryAction>
                        <Button variant="outlined" color="primary">
                          Configure
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Box>
              )}

              {/* Help & Support Settings */}
              {activeSection === "help" && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Help & Support
                  </Typography>

                  <Alert severity="info" sx={{ mb: 3 }}>
                    Need help? Our support team is available 24/7 to assist you.
                  </Alert>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom>
                            Documentation
                          </Typography>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            paragraph
                          >
                            Access comprehensive guides and documentation for
                            HyperSonics Pro.
                          </Typography>
                          <Button variant="outlined" color="primary" fullWidth>
                            View Documentation
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom>
                            Contact Support
                          </Typography>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            paragraph
                          >
                            Get in touch with our support team for personalized
                            assistance.
                          </Typography>
                          <Button variant="outlined" color="primary" fullWidth>
                            Contact Support
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom>
                            FAQs
                          </Typography>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            paragraph
                          >
                            Find answers to commonly asked questions about
                            HyperSonics Pro.
                          </Typography>
                          <Button variant="outlined" color="primary" fullWidth>
                            View FAQs
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle1" gutterBottom>
                            Video Tutorials
                          </Typography>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            paragraph
                          >
                            Watch video tutorials to learn how to use
                            HyperSonics Pro.
                          </Typography>
                          <Button variant="outlined" color="primary" fullWidth>
                            Watch Tutorials
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Edit Profile Dialog */}
      <Dialog
        open={profileDialogOpen}
        onClose={handleProfileDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={profileData.name}
              onChange={handleProfileChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={profileData.email}
              onChange={handleProfileChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={profileData.phone}
              onChange={handleProfileChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Department"
              name="department"
              value={profileData.department}
              onChange={handleProfileChange}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleProfileDialogClose}>Cancel</Button>
          <Button
            onClick={handleProfileUpdate}
            variant="contained"
            color="primary"
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Change Password Dialog */}
      <Dialog
        open={passwordDialogOpen}
        onClose={handlePasswordDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Current Password"
              name="currentPassword"
              type="password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="New Password"
              name="newPassword"
              type="password"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handlePasswordDialogClose}>Cancel</Button>
          <Button
            onClick={handlePasswordUpdate}
            variant="contained"
            color="primary"
          >
            Update Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SettingsScreen;
