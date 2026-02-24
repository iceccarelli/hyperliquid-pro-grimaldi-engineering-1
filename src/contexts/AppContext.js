import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import mockData from "../data/mockData";

// Create context
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Data states with lazy loading approach
  const [robots, setRobots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [clients, setClients] = useState([]);
  const [locations, setLocations] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Pagination states for data
  const [robotsPage, setRobotsPage] = useState(1);
  const [bookingsPage, setBookingsPage] = useState(1);
  const [clientsPage, setClientsPage] = useState(1);
  const [locationsPage, setLocationsPage] = useState(1);

  // Page size for pagination
  const PAGE_SIZE = 10;

  // UI states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Initialize with essential data only, load other data on demand
  useEffect(() => {
    // Only load initial data for visible components
    const loadInitialData = async () => {
      setIsLoading(true);

      try {
        // Simulate network delay for realistic testing
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Load only first page of each data type
        setRobots(mockData.robots.slice(0, PAGE_SIZE));
        setBookings(mockData.bookings.slice(0, PAGE_SIZE));
        setClients(
          mockData.clients ? mockData.clients.slice(0, PAGE_SIZE) : []
        );
        setLocations(
          mockData.locations ? mockData.locations.slice(0, PAGE_SIZE) : []
        );
        setNotifications(
          mockData.notifications ? mockData.notifications.slice(0, 5) : []
        );
      } catch (err) {
        console.error("Error loading initial data:", err);
        setError("Failed to load initial data");
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();

    // Check if user is already logged in (from localStorage in a real app)
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }

    // Set up online/offline detection
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Load more data on demand with pagination
  const loadMoreRobots = useCallback(async () => {
    if (robots.length >= mockData.robots.length) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      const nextPage = robotsPage + 1;
      const startIndex = (nextPage - 1) * PAGE_SIZE;
      const endIndex = startIndex + PAGE_SIZE;
      const newRobots = mockData.robots.slice(startIndex, endIndex);

      setRobots((prev) => [...prev, ...newRobots]);
      setRobotsPage(nextPage);
    } catch (err) {
      console.error("Error loading more robots:", err);
    } finally {
      setIsLoading(false);
    }
  }, [robots.length, robotsPage]);

  const loadMoreBookings = useCallback(async () => {
    if (bookings.length >= mockData.bookings.length) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      const nextPage = bookingsPage + 1;
      const startIndex = (nextPage - 1) * PAGE_SIZE;
      const endIndex = startIndex + PAGE_SIZE;
      const newBookings = mockData.bookings.slice(startIndex, endIndex);

      setBookings((prev) => [...prev, ...newBookings]);
      setBookingsPage(nextPage);
    } catch (err) {
      console.error("Error loading more bookings:", err);
    } finally {
      setIsLoading(false);
    }
  }, [bookings.length, bookingsPage]);

  // Authentication functions
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      // In a real app, this would be an API call
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Mock validation
      if (email === "admin@hypersonicspro.com" && password === "password") {
        const userData = {
          id: "user-1",
          name: "Admin User",
          email: "admin@hypersonicspro.com",
          role: "Administrator",
          avatar: "/assets/images/avatar.jpg",
        };

        setUser(userData);
        setIsAuthenticated(true);

        // Save to localStorage (in a real app, you'd store a token)
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("isAuthenticated", "true");

        return { success: true };
      } else {
        throw new Error("Invalid email or password");
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
  }, []);

  // Robot functions with memoization
  const getRobotById = useCallback(
    (id) => {
      return robots.find((robot) => robot.id === id) || null;
    },
    [robots]
  );

  const updateRobot = useCallback((id, data) => {
    setRobots((prevRobots) =>
      prevRobots.map((robot) =>
        robot.id === id ? { ...robot, ...data } : robot
      )
    );
  }, []);

  // Booking functions with memoization
  const getBookingById = useCallback(
    (id) => {
      return bookings.find((booking) => booking.id === id) || null;
    },
    [bookings]
  );

  const createBooking = useCallback(
    (bookingData) => {
      const newBooking = {
        id: `BK-${new Date().getFullYear()}-${String(
          bookings.length + 1
        ).padStart(4, "0")}`,
        status: "Pending",
        createdAt: new Date().toISOString(),
        ...bookingData,
      };

      setBookings((prevBookings) => [...prevBookings, newBooking]);
      return newBooking;
    },
    [bookings.length]
  );

  const updateBooking = useCallback((id, data) => {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === id ? { ...booking, ...data } : booking
      )
    );
  }, []);

  // Notification functions with memoization
  const markNotificationAsRead = useCallback((id) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) => ({ ...notification, read: true }))
    );
  }, []);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      // State
      user,
      isAuthenticated,
      robots,
      bookings,
      clients,
      locations,
      notifications,
      isLoading,
      error,
      isOnline,

      // Pagination functions
      loadMoreRobots,
      loadMoreBookings,

      // Auth functions
      login,
      logout,

      // Robot functions
      getRobotById,
      updateRobot,

      // Booking functions
      getBookingById,
      createBooking,
      updateBooking,

      // Notification functions
      markNotificationAsRead,
      markAllNotificationsAsRead,
    }),
    [
      user,
      isAuthenticated,
      robots,
      bookings,
      clients,
      locations,
      notifications,
      isLoading,
      error,
      isOnline,
      loadMoreRobots,
      loadMoreBookings,
      login,
      logout,
      getRobotById,
      updateRobot,
      getBookingById,
      createBooking,
      updateBooking,
      markNotificationAsRead,
      markAllNotificationsAsRead,
    ]
  );

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

export default AppContext;
