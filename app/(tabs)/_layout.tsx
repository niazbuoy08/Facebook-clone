import { Tabs } from "expo-router";
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet, Image } from "react-native";
import { router, usePathname } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// Facebook navigation items with proper routes and exact icons
const navigationItems = [
  { name: "home", icon: "home", route: "/home", badge: 0 },
  { name: "profile", icon: "account", route: "/profile", badge: 0 },
  { name: "watch", icon: "television-play", route: "/watch", badge: 0 },
  { name: "marketplace", icon: "store", route: "/marketplace", badge: 0 },
  { name: "notifications", icon: "bell", route: "/notifications", badge: 5 },
  { name: "menu", icon: "menu", route: "/menu", badge: 0 },
];

// Notification Badge Component
const NotificationBadge: React.FC<{ count: number }> = ({ count }) => {
  if (count === 0) return null;

  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>
        {count > 99 ? "99+" : count.toString()}
      </Text>
    </View>
  );
};

// Custom Top Navigation Header Component
const FacebookTopNavigation: React.FC = () => {
  const pathname = usePathname();

  const handleNavigation = (route: string) => {
    try {
      router.push(route);
    } catch (error) {
      console.warn("Navigation error:", error);
    }
  };

  const isActive = (route: string) => {
    // Handle root path and nested paths
    if (pathname === "/" && route === "/home") return true;
    if (pathname === route) return true;
    
    const currentRoute = pathname.split("/").pop() || pathname;
    const targetRoute = route.split("/").pop();
    return currentRoute === targetRoute;
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      {/* Top Header with Logo and Actions */}
      <View style={styles.topHeader}>
        {/* Facebook Logo */}
        <Text style={styles.facebookLogo}>facebook</Text>

        {/* Right Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity 
            style={styles.actionIcon}
            activeOpacity={0.7}
          >
            <Icon name="plus" size={20} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionIcon}
            activeOpacity={0.7}
          >
            <Icon name="magnify" size={20} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionIcon}
            activeOpacity={0.7}
          >
            <Icon name="message" size={20} color="#000000" />
            <View style={styles.messageBadge}>
              <Text style={styles.messageBadgeText}>7</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Tabs */}
      <View style={styles.navigationHeader}>
        <View style={styles.navigationSection}>
          {navigationItems.map((item) => {
            const active = isActive(item.route);

            return (
              <TouchableOpacity
                key={item.name}
                style={styles.navButton}
                onPress={() => handleNavigation(item.route)}
                activeOpacity={0.6}
              >
                <View style={styles.iconWrapper}>
                  <Icon
                    name={item.icon}
                    size={26}
                    color={active ? "#1877f2" : "#000000"}
                  />
                  <NotificationBadge count={item.badge} />
                </View>
                {active && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Profile Picture */}
        <TouchableOpacity 
          style={styles.profileSection}
          activeOpacity={0.8}
          onPress={() => handleNavigation("/profile")}
        >
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=8" }}
            style={styles.profileImage}
          />
          <View style={styles.menuIndicator}>
            <Icon name="chevron-down" size={10} color="#fff" />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default function TabLayout() {
  return (
    <>
      {/* Custom Top Navigation */}
      <FacebookTopNavigation />

      {/* Hidden Tabs for Routing */}
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            display: "none",
            height: 0,
            position: "absolute",
            bottom: -100, // Move offscreen
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <Icon name="home" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <Icon name="account" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="watch"
          options={{
            title: "Watch",
            tabBarIcon: ({ color }) => (
              <Icon name="television-play" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="marketplace"
          options={{
            title: "Marketplace",
            tabBarIcon: ({ color }) => (
              <Icon name="store" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="notifications"
          options={{
            title: "Notifications",
            tabBarIcon: ({ color }) => (
              <Icon name="bell" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="menu"
          options={{
            title: "Menu",
            tabBarIcon: ({ color }) => (
              <Icon name="menu" size={28} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
    zIndex: 1000,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  // Top Header (Logo + Actions)
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    height: 56,
  },
  facebookLogo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1877f2",
    letterSpacing: -0.5,
  },
  actionsSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f2f5",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  messageBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: "#ff3040",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  messageBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
    textAlign: "center",
  },

  // Navigation Header (Tabs + Profile)
  navigationHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
    paddingHorizontal: 12,
    height: 50,
  },
  navigationSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 12,
  },
  navButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 8,
    position: "relative",
    flex: 1,
    minHeight: 44, // Ensure touchable area
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "#1877f2",
    borderRadius: 2,
  },

  // Badge
  badge: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: "#ff3040",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },

  // Profile Section
  profileSection: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    padding: 4,
  },
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  menuIndicator: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    backgroundColor: "#42B883",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  menuIcon: {
    fontSize: 8,
    color: "#fff",
    fontWeight: "bold",
  },
});