import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  FlatList, 
  ScrollView,
  Dimensions 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Post } from "@/types/post";
import { User } from "@/types/user";

const { width } = Dimensions.get('window');

// Dummy logged-in user with more Facebook-like data
const currentUser: User = {
  id: "u1",
  name: "John Doe",
  avatar: "https://i.pravatar.cc/150?img=10",
  email: "johndoe@example.com",
  coverPhoto: "https://picsum.photos/800/300?random=20",
  bio: "Software Developer | Tech Enthusiast | Coffee Lover ☕",
  location: "San Francisco, CA",
  workplace: "Tech Solutions Inc.",
  joinDate: "Joined December 2019",
  friends: 342,
  photos: 67,
};

// Enhanced posts with Facebook-style content
const myPosts: Post[] = [
  {
    id: "p1",
    user: currentUser,
    content: "Excited to share that our team just launched a new feature! 🚀 Couldn't have done it without this amazing group of people. Feeling grateful and ready for the next challenge!",
    image: "https://picsum.photos/600/400?random=10",
    likes: 94,
    comments: 18,
    shares: 7,
    createdAt: "3 hours ago",
  },
  {
    id: "p2",
    user: currentUser,
    content: "Perfect weekend getaway! Sometimes you just need to disconnect and enjoy the simple things in life 🌊🌅",
    image: "https://picsum.photos/600/400?random=11",
    likes: 156,
    comments: 24,
    shares: 12,
    createdAt: "2 days ago",
  },
  {
    id: "p3",
    user: currentUser,
    content: "Celebrating 5 years at Tech Solutions Inc.! Time flies when you're doing what you love. Here's to many more years of innovation and growth! 🎉",
    likes: 67,
    comments: 31,
    shares: 4,
    createdAt: "1 week ago",
  },
];

// Navigation tabs
const profileTabs = ["Posts", "About", "Friends", "Photos", "Videos", "More"];

// Header Component
const ProfileHeader: React.FC = () => (
  <View style={styles.headerContainer}>
    <Text style={styles.headerTitle}>facebook</Text>
    <View style={styles.headerIcons}>
      <TouchableOpacity style={styles.headerIcon}>
        <Text style={styles.iconText}>🔍</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.headerIcon}>
        <Text style={styles.iconText}>💬</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.headerIcon}>
        <Text style={styles.iconText}>⋯</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Cover Photo and Profile Picture Section
const CoverSection: React.FC = () => (
  <View style={styles.coverSection}>
    {/* Cover Photo */}
    <View style={styles.coverPhotoContainer}>
      <Image source={{ uri: currentUser.coverPhoto }} style={styles.coverPhoto} />
      <TouchableOpacity style={styles.editCoverButton}>
        <Text style={styles.editCoverIcon}>📷</Text>
      </TouchableOpacity>
    </View>

    {/* Profile Info */}
    <View style={styles.profileInfo}>
      <View style={styles.avatarContainer}>
        <Image source={{ uri: currentUser.avatar }} style={styles.profileAvatar} />
        <TouchableOpacity style={styles.cameraButton}>
          <Text style={styles.cameraIcon}>📷</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.userDetails}>
        <Text style={styles.userName}>{currentUser.name}</Text>
        <Text style={styles.friendsCount}>{currentUser.friends} friends</Text>
        
        {/* Mutual friends preview */}
        <View style={styles.mutualFriends}>
          <Image source={{ uri: "https://i.pravatar.cc/30?img=1" }} style={styles.mutualAvatar} />
          <Image source={{ uri: "https://i.pravatar.cc/30?img=2" }} style={styles.mutualAvatar} />
          <Image source={{ uri: "https://i.pravatar.cc/30?img=3" }} style={styles.mutualAvatar} />
        </View>
      </View>
    </View>

    {/* Action Buttons */}
    <View style={styles.actionButtonsContainer}>
      <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
        <Text style={styles.addStoryIcon}>+</Text>
        <Text style={styles.primaryButtonText}>Add to story</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
        <Text style={styles.editIcon}>✏️</Text>
        <Text style={styles.secondaryButtonText}>Edit profile</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.moreActionsButton}>
        <Text style={styles.moreActionsIcon}>⋯</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Profile Stats Component
const ProfileStats: React.FC = () => (
  <View style={styles.statsContainer}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <TouchableOpacity style={styles.statItem}>
        <Text style={styles.statNumber}>{currentUser.photos}</Text>
        <Text style={styles.statLabel}>Photos</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.statItem}>
        <Text style={styles.statNumber}>{currentUser.friends}</Text>
        <Text style={styles.statLabel}>Friends</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.statItem}>
        <Text style={styles.statNumber}>156</Text>
        <Text style={styles.statLabel}>Posts</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.statItem}>
        <Text style={styles.statNumber}>23</Text>
        <Text style={styles.statLabel}>Videos</Text>
      </TouchableOpacity>
    </ScrollView>
  </View>
);

// About Section Component
const AboutSection: React.FC = () => (
  <View style={styles.aboutSection}>
    <Text style={styles.sectionTitle}>About</Text>
    
    <View style={styles.aboutItem}>
      <Text style={styles.aboutIcon}>💼</Text>
      <Text style={styles.aboutText}>Works at {currentUser.workplace}</Text>
    </View>
    
    <View style={styles.aboutItem}>
      <Text style={styles.aboutIcon}>📍</Text>
      <Text style={styles.aboutText}>Lives in {currentUser.location}</Text>
    </View>
    
    <View style={styles.aboutItem}>
      <Text style={styles.aboutIcon}>📅</Text>
      <Text style={styles.aboutText}>{currentUser.joinDate}</Text>
    </View>
    
    <TouchableOpacity style={styles.seeMoreButton}>
      <Text style={styles.seeMoreText}>See more about John</Text>
    </TouchableOpacity>
  </View>
);

// Navigation Tabs
const NavigationTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Posts");
  
  return (
    <View style={styles.tabsContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {profileTabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab && styles.activeTabText
            ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

// Enhanced PostCard for Profile
const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <View style={styles.postCard}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
        <View style={styles.postUserInfo}>
          <Text style={styles.postUsername}>{post.user.name}</Text>
          <Text style={styles.postTimestamp}>{post.createdAt}</Text>
        </View>
        <TouchableOpacity style={styles.postMoreButton}>
          <Text style={styles.postMoreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Post Content */}
      <Text style={styles.postContent}>{post.content}</Text>
      {post.image && (
        <TouchableOpacity>
          <Image source={{ uri: post.image }} style={styles.postImage} />
        </TouchableOpacity>
      )}

      {/* Engagement Stats */}
      <View style={styles.engagementStats}>
        <View style={styles.likesInfo}>
          <View style={styles.reactionIcons}>
            <Text style={styles.reactionIcon}>👍</Text>
            <Text style={styles.reactionIcon}>❤️</Text>
          </View>
          <Text style={styles.engagementText}>{likeCount}</Text>
        </View>
        <View style={styles.commentsShares}>
          <Text style={styles.engagementText}>{post.comments} comments</Text>
          {post.shares && post.shares > 0 && (
            <Text style={styles.engagementText}>{post.shares} shares</Text>
          )}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, liked && styles.likedButton]} 
          onPress={handleLike}
        >
          <Text style={[styles.actionIcon, liked && styles.likedIcon]}>👍</Text>
          <Text style={[styles.actionText, liked && styles.likedText]}>Like</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📤</Text>
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader />
      
      <FlatList
        data={[]}
        ListHeaderComponent={() => (
          <View>
            <CoverSection />
            <ProfileStats />
            <AboutSection />
            <NavigationTabs />
          </View>
        )}
        ListFooterComponent={() => (
          <View style={styles.postsSection}>
            {myPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        style={styles.scrollContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f0f2f5" 
  },
  scrollContainer: {
    flex: 1,
  },

  // Header
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1877f2",
  },
  headerIcons: {
    flexDirection: "row",
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f2f5",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  iconText: {
    fontSize: 20,
  },

  // Cover Section
  coverSection: {
    backgroundColor: "#fff",
  },
  coverPhotoContainer: {
    position: "relative",
    height: 200,
  },
  coverPhoto: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  editCoverButton: {
    position: "absolute",
    bottom: 16,
    right: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  editCoverIcon: {
    fontSize: 20,
  },

  // Profile Info
  profileInfo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    position: "relative",
  },
  avatarContainer: {
    position: "absolute",
    top: -40,
    left: 16,
    zIndex: 1,
  },
  profileAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
  },
  cameraButton: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "#e4e6ea",
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraIcon: {
    fontSize: 16,
  },
  userDetails: {
    marginTop: 90,
    alignItems: "flex-start",
  },
  userName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#050505",
    marginBottom: 4,
  },
  friendsCount: {
    fontSize: 15,
    color: "#65676b",
    marginBottom: 8,
  },
  mutualFriends: {
    flexDirection: "row",
    alignItems: "center",
  },
  mutualAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#fff",
    marginLeft: -4,
  },

  // Action Buttons
  actionButtonsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 8,
  },
  primaryButton: {
    backgroundColor: "#1877f2",
  },
  secondaryButton: {
    backgroundColor: "#e4e6ea",
  },
  addStoryIcon: {
    fontSize: 16,
    color: "#fff",
    marginRight: 6,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  editIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  secondaryButtonText: {
    color: "#050505",
    fontSize: 15,
    fontWeight: "600",
  },
  moreActionsButton: {
    width: 44,
    height: 36,
    backgroundColor: "#e4e6ea",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  moreActionsIcon: {
    fontSize: 18,
    color: "#050505",
  },

  // Stats Section
  statsContainer: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderBottomWidth: 8,
    borderBottomColor: "#f0f2f5",
  },
  statItem: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#050505",
  },
  statLabel: {
    fontSize: 13,
    color: "#65676b",
    marginTop: 2,
  },

  // About Section
  aboutSection: {
    backgroundColor: "#fff",
    padding: 16,
    borderBottomWidth: 8,
    borderBottomColor: "#f0f2f5",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#050505",
    marginBottom: 12,
  },
  aboutItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  aboutIcon: {
    fontSize: 16,
    marginRight: 12,
    width: 20,
  },
  aboutText: {
    fontSize: 15,
    color: "#050505",
  },
  seeMoreButton: {
    marginTop: 8,
  },
  seeMoreText: {
    fontSize: 15,
    color: "#1877f2",
    fontWeight: "500",
  },

  // Navigation Tabs
  tabsContainer: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#1877f2",
  },
  tabText: {
    fontSize: 15,
    color: "#65676b",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#1877f2",
    fontWeight: "600",
  },

  // Posts Section
  postsSection: {
    paddingTop: 8,
  },
  postCard: {
    backgroundColor: "#fff",
    marginBottom: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e4e6ea",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postUserInfo: {
    flex: 1,
  },
  postUsername: {
    fontSize: 15,
    fontWeight: "600",
    color: "#050505",
  },
  postTimestamp: {
    fontSize: 13,
    color: "#65676b",
    marginTop: 1,
  },
  postMoreButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  postMoreIcon: {
    fontSize: 20,
    color: "#65676b",
  },
  postContent: {
    fontSize: 15,
    lineHeight: 20,
    color: "#050505",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postImage: {
    width: width,
    height: 300,
    resizeMode: "cover",
  },

  // Engagement
  engagementStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
  },
  likesInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  reactionIcons: {
    flexDirection: "row",
    marginRight: 6,
  },
  reactionIcon: {
    fontSize: 16,
    marginLeft: -2,
  },
  engagementText: {
    fontSize: 13,
    color: "#65676b",
  },
  commentsShares: {
    flexDirection: "row",
    gap: 8,
  },

  // Action Buttons
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  likedButton: {
    backgroundColor: "#e7f3ff",
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 6,
  },
  actionText: {
    fontSize: 15,
    color: "#65676b",
    fontWeight: "600",
  },
  likedIcon: {
    color: "#1877f2",
  },
  likedText: {
    color: "#1877f2",
  },
});