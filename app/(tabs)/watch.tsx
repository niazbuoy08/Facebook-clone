import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

// Types
interface Video {
  id: string;
  title: string;
  creator: {
    name: string;
    avatar: string;
    verified?: boolean;
  };
  thumbnail: string;
  duration: string;
  views: string;
  timePosted: string;
  isLive?: boolean;
  liveViewers?: string;
}

interface WatchCategory {
  id: string;
  name: string;
  icon: string;
}

// Watch categories
const watchCategories: WatchCategory[] = [
  { id: "1", name: "For You", icon: "⭐" },
  { id: "2", name: "Live", icon: "🔴" },
  { id: "3", name: "Following", icon: "👥" },
  { id: "4", name: "Saved", icon: "🔖" },
  { id: "5", name: "Recent", icon: "🕒" },
];

// Sample videos data
const videos: Video[] = [
  {
    id: "1",
    title: "Amazing Street Food in Dhaka | Best Local Eats",
    creator: {
      name: "Food Explorer BD",
      avatar: "https://i.pravatar.cc/150?img=20",
      verified: true,
    },
    thumbnail: "https://picsum.photos/600/400?random=20",
    duration: "8:32",
    views: "127K",
    timePosted: "2 hours ago",
  },
  {
    id: "2",
    title: "LIVE: Cricket Match Highlights & Analysis",
    creator: {
      name: "Sports Central",
      avatar: "https://i.pravatar.cc/150?img=21",
      verified: true,
    },
    thumbnail: "https://picsum.photos/600/400?random=21",
    duration: "LIVE",
    views: "45K",
    timePosted: "Live now",
    isLive: true,
    liveViewers: "45K",
  },
  {
    id: "3",
    title: "10 Minute Home Workout - No Equipment Needed",
    creator: {
      name: "Fitness Guru",
      avatar: "https://i.pravatar.cc/150?img=22",
    },
    thumbnail: "https://picsum.photos/600/400?random=22",
    duration: "10:15",
    views: "89K",
    timePosted: "1 day ago",
  },
  {
    id: "4",
    title: "Traditional Bengali Cooking with Grandma",
    creator: {
      name: "Heritage Kitchen",
      avatar: "https://i.pravatar.cc/150?img=23",
      verified: true,
    },
    thumbnail: "https://picsum.photos/600/400?random=23",
    duration: "15:22",
    views: "203K",
    timePosted: "3 days ago",
  },
  {
    id: "5",
    title: "Funny Cat Compilation | Try Not to Laugh",
    creator: {
      name: "Pet Paradise",
      avatar: "https://i.pravatar.cc/150?img=24",
    },
    thumbnail: "https://picsum.photos/600/400?random=24",
    duration: "6:45",
    views: "156K",
    timePosted: "5 days ago",
  },
  {
    id: "6",
    title: "LIVE: Late Night Talk Show with Celebrity Guest",
    creator: {
      name: "Night Show BD",
      avatar: "https://i.pravatar.cc/150?img=25",
      verified: true,
    },
    thumbnail: "https://picsum.photos/600/400?random=25",
    duration: "LIVE",
    views: "23K",
    timePosted: "Live now",
    isLive: true,
    liveViewers: "23K",
  },
];

// Watch Categories Component
const WatchCategories: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("1");

  return (
    <View style={styles.categoriesContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScrollContent}
      >
        {watchCategories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              activeCategory === category.id && styles.activeCategoryButton
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <Text style={styles.categoryButtonIcon}>{category.icon}</Text>
            <Text style={[
              styles.categoryButtonText,
              activeCategory === category.id && styles.activeCategoryText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

// Video Card Component
const VideoCard: React.FC<{ video: Video }> = ({ video }) => (
  <TouchableOpacity style={styles.videoCard}>
    <View style={styles.videoThumbnailContainer}>
      <Image source={{ uri: video.thumbnail }} style={styles.videoThumbnail} />
      
      {/* Duration/Live Badge */}
      <View style={[
        styles.durationBadge,
        video.isLive && styles.liveBadge
      ]}>
        <Text style={[
          styles.durationText,
          video.isLive && styles.liveText
        ]}>
          {video.isLive ? "LIVE" : video.duration}
        </Text>
      </View>

      {/* Live Viewers */}
      {video.isLive && (
        <View style={styles.liveViewers}>
          <Text style={styles.liveViewersText}>👀 {video.liveViewers}</Text>
        </View>
      )}

      {/* Play Button Overlay */}
      <View style={styles.playButtonOverlay}>
        <View style={styles.playButton}>
          <Text style={styles.playIcon}>▶️</Text>
        </View>
      </View>
    </View>

    {/* Video Info */}
    <View style={styles.videoInfo}>
      <View style={styles.creatorInfo}>
        <Image source={{ uri: video.creator.avatar }} style={styles.creatorAvatar} />
        <View style={styles.creatorDetails}>
          <View style={styles.creatorNameRow}>
            <Text style={styles.creatorName}>{video.creator.name}</Text>
            {video.creator.verified && (
              <Text style={styles.verifiedBadge}>✓</Text>
            )}
          </View>
          <Text style={styles.videoMeta}>
            {video.views} views • {video.timePosted}
          </Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.videoTitle} numberOfLines={2}>
        {video.title}
      </Text>
    </View>
  </TouchableOpacity>
);

// Live Videos Section
const LiveVideos: React.FC = () => {
  const liveVideos = videos.filter(video => video.isLive);
  
  if (liveVideos.length === 0) return null;

  return (
    <View style={styles.liveSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>🔴 Live now</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.liveVideosScroll}
      >
        {liveVideos.map((video) => (
          <TouchableOpacity key={video.id} style={styles.liveVideoCard}>
            <Image source={{ uri: video.thumbnail }} style={styles.liveVideoThumbnail} />
            <View style={styles.liveBadgeOverlay}>
              <Text style={styles.liveTextOverlay}>LIVE</Text>
            </View>
            <View style={styles.liveVideoInfo}>
              <Text style={styles.liveVideoTitle} numberOfLines={2}>
                {video.title}
              </Text>
              <Text style={styles.liveVideoCreator}>{video.creator.name}</Text>
              <Text style={styles.liveVideoViewers}>👀 {video.liveViewers}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default function WatchScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Watch Categories */}
        <WatchCategories />

        {/* Live Videos Section */}
        <LiveVideos />

        {/* Main Video Feed */}
        <View style={styles.videoFeed}>
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  // Categories
  categoriesContainer: {
    backgroundColor: "#000",
    paddingVertical: 8,
  },
  categoriesScrollContent: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: "#2a2a2a",
  },
  activeCategoryButton: {
    backgroundColor: "#1877f2",
  },
  categoryButtonIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  activeCategoryText: {
    color: "#fff",
  },

  // Live Section
  liveSection: {
    backgroundColor: "#000",
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  seeAllText: {
    fontSize: 16,
    color: "#1877f2",
    fontWeight: "600",
  },
  liveVideosScroll: {
    paddingHorizontal: 16,
  },
  liveVideoCard: {
    width: 200,
    marginRight: 12,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
  },
  liveVideoThumbnail: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  liveBadgeOverlay: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#ff3040",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  liveTextOverlay: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  liveVideoInfo: {
    padding: 12,
    backgroundColor: "#1a1a1a",
  },
  liveVideoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  liveVideoCreator: {
    fontSize: 13,
    color: "#b0b3b8",
    marginBottom: 2,
  },
  liveVideoViewers: {
    fontSize: 12,
    color: "#b0b3b8",
  },

  // Video Feed
  videoFeed: {
    backgroundColor: "#000",
  },

  // Video Card
  videoCard: {
    marginBottom: 24,
  },
  videoThumbnailContainer: {
    position: "relative",
  },
  videoThumbnail: {
    width: width,
    height: 220,
    resizeMode: "cover",
  },
  durationBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  liveBadge: {
    backgroundColor: "#ff3040",
  },
  durationText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  liveText: {
    color: "#fff",
  },
  liveViewers: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  liveViewersText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  playButtonOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  playIcon: {
    fontSize: 24,
    marginLeft: 4, // Slight offset to center the triangle
  },

  // Video Info
  videoInfo: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  creatorInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  creatorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  creatorDetails: {
    flex: 1,
  },
  creatorNameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  creatorName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
    marginRight: 4,
  },
  verifiedBadge: {
    fontSize: 14,
    color: "#1877f2",
  },
  videoMeta: {
    fontSize: 13,
    color: "#b0b3b8",
    marginTop: 2,
  },
  moreButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  moreIcon: {
    fontSize: 20,
    color: "#b0b3b8",
    fontWeight: "bold",
  },
  videoTitle: {
    fontSize: 16,
    lineHeight: 22,
    color: "#fff",
    fontWeight: "500",
  },
});