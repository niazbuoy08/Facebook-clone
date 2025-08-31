import React, { useState } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  Image, 
  TouchableOpacity,
  StatusBar
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Notification {
  id: string;
  type: "story" | "comment" | "photo" | "note" | "page_share" | "page_invite";
  user?: {
    name: string;
    avatar: string;
  };
  message: string;
  time: string;
  isRead: boolean;
  hasActions?: boolean;
  iconType: "clock" | "comment" | "camera" | "note" | "share" | "like";
  iconColor: string;
  section: "new" | "earlier";
}

// Facebook notifications data matching the image
const notifications: Notification[] = [
  {
    id: "1",
    type: "story",
    message: "Your last story has expired. You can create a new story.",
    time: "48 minutes ago",
    isRead: false,
    iconType: "clock",
    iconColor: "#42C7F5",
    section: "new",
  },
  {
    id: "2",
    type: "comment",
    user: { name: "Bakibillah Sakib", avatar: "https://i.pravatar.cc/150?img=12" },
    message: "mentioned you and others in a comment in Present IUTians.",
    time: "Yesterday at 4:18 PM",
    isRead: true,
    iconType: "comment",
    iconColor: "#42C755",
    section: "earlier",
  },
  {
    id: "3",
    type: "photo",
    user: { name: "Next", avatar: "https://i.pravatar.cc/150?img=13" },
    message: "added a new photo: \"Daisy days, sunny rays... and no, we're...\"",
    time: "Yesterday at 2:45 PM",
    isRead: true,
    iconType: "camera",
    iconColor: "#1877F2",
    section: "earlier",
  },
  {
    id: "4",
    type: "note",
    user: { name: "User", avatar: "https://i.pravatar.cc/150?img=14" },
    message: "Your note has expired. You can create a new note.",
    time: "Sat at 7:20 AM",
    isRead: true,
    iconType: "note",
    iconColor: "#1877F2",
    section: "earlier",
  },
  {
    id: "5",
    type: "page_share",
    user: { name: "IBA- JU Business Club", avatar: "https://i.pravatar.cc/150?img=15" },
    message: "shared a post.",
    time: "Sat at 1:25 AM",
    isRead: true,
    iconType: "share",
    iconColor: "#1877F2",
    section: "earlier",
  },
  {
    id: "6",
    type: "page_invite",
    user: { name: "Samia Masud Momo", avatar: "https://i.pravatar.cc/150?img=16" },
    message: "invited you to like জাগরণী প্রকল্প সংসদ.",
    time: "Fri at 4:19 PM",
    isRead: true,
    hasActions: true,
    iconType: "like",
    iconColor: "#FF8C42",
    section: "earlier",
  },
];

// Get notification icon based on type
const getNotificationIcon = (iconType: string) => {
  switch (iconType) {
    case "clock": return "⏰";
    case "comment": return "💬";
    case "camera": return "📷";
    case "note": return "📝";
    case "share": return "📤";
    case "like": return "👍";
    default: return "🔔";
  }
};



// Header Component
const NotificationsHeader: React.FC = () => (
  <View style={styles.header}>
    <Text style={styles.headerTitle}>Notifications</Text>
    <TouchableOpacity style={styles.searchButton}>
      <Text style={styles.searchIcon}>🔍</Text>
    </TouchableOpacity>
  </View>
);

// Section Header Component
const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
  </View>
);

// Notification Item Component
const NotificationItem: React.FC<{ item: Notification }> = ({ item }) => {
  const [isRead, setIsRead] = useState(item.isRead);

  const handlePress = () => {
    setIsRead(true);
  };

  return (
    <TouchableOpacity 
      style={[
        styles.notificationCard,
        !isRead && styles.unreadNotification
      ]}
      onPress={handlePress}
      activeOpacity={0.95}
    >
      <View style={styles.avatarContainer}>
        {item.user ? (
          <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.systemAvatar]}>
            <Text style={styles.systemIcon}>📱</Text>
          </View>
        )}
        
        {/* Notification type icon overlay */}
        <View style={[styles.notificationIcon, { backgroundColor: item.iconColor }]}>
          <Text style={styles.iconEmoji}>{getNotificationIcon(item.iconType)}</Text>
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.message}>
          {item.user && <Text style={styles.username}>{item.user.name} </Text>}
          <Text style={styles.messageText}>{item.message}</Text>
        </Text>
        <Text style={styles.time}>{item.time}</Text>

        {/* Page Invite Actions */}
        {item.hasActions && (
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.acceptButton}>
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.declineButton}>
              <Text style={styles.declineText}>Decline</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* More options */}
      <TouchableOpacity style={styles.moreButton}>
        <Text style={styles.moreIcon}>⋯</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// See Previous Button
const SeePreviousButton: React.FC = () => (
  <TouchableOpacity style={styles.seePreviousButton}>
    <Text style={styles.seePreviousText}>See previous notifications</Text>
  </TouchableOpacity>
);

export default function NotificationsScreen() {
  const newNotifications = notifications.filter(n => n.section === "new");
  const earlierNotifications = notifications.filter(n => n.section === "earlier");

  const renderNotificationWithHeader = (data: Notification[], sectionTitle: string) => (
    <View>
      <SectionHeader title={sectionTitle} />
      {data.map((item) => (
        <NotificationItem key={item.id} item={item} />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <NotificationsHeader />
      
      <FlatList
        data={[1]} // Dummy data to render custom content
        keyExtractor={() => "notifications"}
        renderItem={() => (
          <View>
            {renderNotificationWithHeader(newNotifications, "New")}
            {renderNotificationWithHeader(earlierNotifications, "Earlier")}
            <SeePreviousButton />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        style={styles.notificationsList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff" 
  },



  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#fff",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1C1E21",
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F2F5",
    justifyContent: "center",
    alignItems: "center",
  },
  searchIcon: {
    fontSize: 20,
    color: "#65676B",
  },

  // Section Headers
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1C1E21",
  },

  // Notifications List
  notificationsList: {
    flex: 1,
  },
  notificationCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "flex-start",
  },
  unreadNotification: {
    backgroundColor: "#E7F3FF",
  },

  // Avatar and Icon
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: { 
    width: 56, 
    height: 56, 
    borderRadius: 28,
  },
  systemAvatar: {
    backgroundColor: "#42C7F5",
    justifyContent: "center",
    alignItems: "center",
  },
  systemIcon: {
    fontSize: 24,
    color: "#fff",
  },
  notificationIcon: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  iconEmoji: {
    fontSize: 14,
    color: "#fff",
  },

  // Content
  contentContainer: {
    flex: 1,
    paddingRight: 40,
  },
  message: { 
    fontSize: 15,
    lineHeight: 20,
    color: "#1C1E21",
    marginBottom: 4,
  },
  username: { 
    fontWeight: "600",
    color: "#1C1E21",
  },
  messageText: {
    color: "#1C1E21",
    fontWeight: "400",
  },
  time: { 
    fontSize: 13, 
    color: "#65676B", 
    fontWeight: "400",
  },

  // Action Buttons
  actionButtons: {
    flexDirection: "row",
    marginTop: 12,
    gap: 8,
  },
  acceptButton: {
    backgroundColor: "#1877F2",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: "center",
  },
  acceptText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  declineButton: {
    backgroundColor: "#E4E6EA",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: "center",
  },
  declineText: {
    color: "#1C1E21",
    fontSize: 15,
    fontWeight: "600",
  },

  // More Options
  moreButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  moreIcon: {
    fontSize: 20,
    color: "#65676B",
    fontWeight: "bold",
  },

  // See Previous Button
  seePreviousButton: {
    backgroundColor: "#F0F2F5",
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  seePreviousText: {
    fontSize: 15,
    color: "#65676B",
    fontWeight: "500",
  },
});