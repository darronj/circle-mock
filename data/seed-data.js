const fs = require('fs');
const path = require('path');

// Helper to generate random date within last 30 days
const randomDate = (daysAgo = 30) => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
};

// Generate members
const members = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    avatar_url: "https://i.pravatar.cc/150?img=1",
    bio: "Community manager and tech enthusiast. Love connecting people!",
    role: "admin",
    joined_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@example.com",
    avatar_url: "https://i.pravatar.cc/150?img=2",
    bio: "Software developer passionate about open source and collaboration.",
    role: "member",
    joined_at: "2024-02-20T14:30:00Z"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@example.com",
    avatar_url: "https://i.pravatar.cc/150?img=3",
    bio: "Designer & creative thinker. Making the web beautiful one pixel at a time.",
    role: "member",
    joined_at: "2024-03-10T09:15:00Z"
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james.w@example.com",
    avatar_url: "https://i.pravatar.cc/150?img=4",
    bio: "Product manager exploring community-driven development.",
    role: "moderator",
    joined_at: "2024-03-25T16:45:00Z"
  },
  {
    id: 5,
    name: "Aisha Patel",
    email: "aisha.p@example.com",
    avatar_url: "https://i.pravatar.cc/150?img=5",
    bio: "Data scientist and ML engineer. Always learning!",
    role: "member",
    joined_at: "2024-04-05T11:20:00Z"
  }
];

// Generate spaces
const spaces = [
  {
    id: 1,
    name: "General Discussion",
    slug: "general",
    description: "General topics and community chat",
    is_private: false,
    member_count: 125,
    post_count: 248
  },
  {
    id: 2,
    name: "Product Updates",
    slug: "product-updates",
    description: "Latest product news and feature announcements",
    is_private: false,
    member_count: 98,
    post_count: 56
  },
  {
    id: 3,
    name: "Developer Corner",
    slug: "developers",
    description: "Technical discussions and code sharing",
    is_private: false,
    member_count: 67,
    post_count: 142
  },
  {
    id: 4,
    name: "Feedback & Ideas",
    slug: "feedback",
    description: "Share your ideas and help shape our roadmap",
    is_private: false,
    member_count: 88,
    post_count: 93
  }
];

// Generate posts
const posts = [
  {
    id: 1,
    member_id: 1,
    space_id: 1,
    title: "Welcome to our community!",
    body: "Hi everyone! We're excited to have you here. This is a space for collaboration, learning, and connecting with like-minded people. Feel free to introduce yourself!",
    status: "published",
    is_pinned: true,
    like_count: 24,
    comment_count: 12,
    created_at: "2024-10-01T10:00:00Z",
    updated_at: "2024-10-01T10:00:00Z"
  },
  {
    id: 2,
    member_id: 2,
    space_id: 3,
    title: "Best practices for API design",
    body: "I've been working on API design lately and wanted to share some key principles:\n\n1. Use RESTful conventions\n2. Version your APIs\n3. Provide clear documentation\n4. Handle errors gracefully\n\nWhat are your thoughts?",
    status: "published",
    is_pinned: false,
    like_count: 18,
    comment_count: 8,
    created_at: randomDate(5),
    updated_at: randomDate(5)
  },
  {
    id: 3,
    member_id: 3,
    space_id: 1,
    title: "Introducing myself - Emily from Design",
    body: "Hey everyone! I'm Emily, a product designer with 5 years of experience. I specialize in user-centered design and accessibility. Looking forward to connecting with you all!",
    status: "published",
    is_pinned: false,
    like_count: 15,
    comment_count: 6,
    created_at: randomDate(10),
    updated_at: randomDate(10)
  },
  {
    id: 4,
    member_id: 4,
    space_id: 4,
    title: "Feature request: Dark mode support",
    body: "Would love to see a dark mode option! It would be great for those late-night coding sessions. Anyone else interested in this?",
    status: "published",
    is_pinned: false,
    like_count: 32,
    comment_count: 15,
    created_at: randomDate(3),
    updated_at: randomDate(3)
  },
  {
    id: 5,
    member_id: 5,
    space_id: 3,
    title: "Machine Learning resources for beginners",
    body: "Starting your ML journey? Here are some great resources:\n\n- Fast.ai courses\n- Andrew Ng's ML course on Coursera\n- Kaggle competitions\n- Hands-On Machine Learning book\n\nHappy to answer questions!",
    status: "published",
    is_pinned: false,
    like_count: 28,
    comment_count: 9,
    created_at: randomDate(7),
    updated_at: randomDate(7)
  },
  {
    id: 6,
    member_id: 1,
    space_id: 2,
    title: "November Product Update",
    body: "Exciting updates this month:\n\n✨ New notification system\n🚀 Improved performance\n🎨 UI refresh\n🔧 Bug fixes and improvements\n\nCheck out the full changelog for details!",
    status: "published",
    is_pinned: true,
    like_count: 45,
    comment_count: 18,
    created_at: randomDate(2),
    updated_at: randomDate(2)
  }
];

// Generate comments
const comments = [
  {
    id: 1,
    post_id: 1,
    member_id: 2,
    parent_id: null,
    body: "Thanks for the warm welcome! Excited to be here.",
    like_count: 5,
    created_at: "2024-10-01T11:30:00Z"
  },
  {
    id: 2,
    post_id: 1,
    member_id: 3,
    parent_id: null,
    body: "Great to be part of this community!",
    like_count: 3,
    created_at: "2024-10-01T12:15:00Z"
  },
  {
    id: 3,
    post_id: 1,
    member_id: 1,
    parent_id: 2,
    body: "Welcome Emily! Glad to have you here.",
    like_count: 2,
    created_at: "2024-10-01T13:00:00Z"
  },
  {
    id: 4,
    post_id: 2,
    member_id: 4,
    body: "Great points! I'd add: always use consistent naming conventions.",
    like_count: 7,
    created_at: randomDate(5)
  },
  {
    id: 5,
    post_id: 2,
    member_id: 5,
    body: "Documentation is so important! Tools like Swagger really help.",
    like_count: 4,
    created_at: randomDate(4)
  },
  {
    id: 6,
    post_id: 4,
    member_id: 2,
    body: "Definitely! Dark mode is essential for developer tools.",
    like_count: 8,
    created_at: randomDate(3)
  },
  {
    id: 7,
    post_id: 4,
    member_id: 3,
    body: "+1 for dark mode. Should follow system preferences too!",
    like_count: 6,
    created_at: randomDate(2)
  },
  {
    id: 8,
    post_id: 5,
    member_id: 1,
    body: "Great resources! The Fast.ai course is particularly good for practical applications.",
    like_count: 5,
    created_at: randomDate(6)
  }
];

// Generate events
const events = [
  {
    id: 1,
    member_id: 1,
    space_id: 1,
    title: "Community Kickoff Meeting",
    description: "Join us for our monthly community meeting to discuss upcoming initiatives and connect with other members.",
    location: "Virtual (Zoom)",
    start_time: "2025-11-20T18:00:00Z",
    end_time: "2025-11-20T19:30:00Z",
    attendee_count: 45,
    status: "upcoming",
    created_at: randomDate(15)
  },
  {
    id: 2,
    member_id: 4,
    space_id: 3,
    title: "Code Review Workshop",
    description: "Learn best practices for conducting effective code reviews. Bring your questions!",
    location: "Virtual (Google Meet)",
    start_time: "2025-11-25T16:00:00Z",
    end_time: "2025-11-25T17:00:00Z",
    attendee_count: 28,
    status: "upcoming",
    created_at: randomDate(10)
  },
  {
    id: 3,
    member_id: 3,
    space_id: 1,
    title: "Design System Q&A",
    description: "Have questions about our design system? Join this interactive Q&A session.",
    location: "Virtual (Teams)",
    start_time: "2025-11-18T15:00:00Z",
    end_time: "2025-11-18T16:00:00Z",
    attendee_count: 32,
    status: "past",
    created_at: randomDate(20)
  }
];

// Generate notifications
const notifications = [
  {
    id: 1,
    member_id: 2,
    type: "comment",
    title: "New comment on your post",
    body: "James Wilson commented on 'Best practices for API design'",
    is_read: false,
    link: "/posts/2",
    created_at: randomDate(1)
  },
  {
    id: 2,
    member_id: 2,
    type: "like",
    title: "Your post was liked",
    body: "Emily Rodriguez liked your post",
    is_read: true,
    link: "/posts/2",
    created_at: randomDate(2)
  },
  {
    id: 3,
    member_id: 3,
    type: "mention",
    title: "You were mentioned",
    body: "Sarah Johnson mentioned you in 'Welcome to our community!'",
    is_read: false,
    link: "/posts/1",
    created_at: randomDate(1)
  },
  {
    id: 4,
    member_id: 4,
    type: "event",
    title: "Event reminder",
    body: "Community Kickoff Meeting starts in 2 days",
    is_read: false,
    link: "/events/1",
    created_at: randomDate(1)
  },
  {
    id: 5,
    member_id: 5,
    type: "comment",
    title: "New comment on your post",
    body: "Sarah Johnson commented on 'Machine Learning resources for beginners'",
    is_read: true,
    link: "/posts/5",
    created_at: randomDate(3)
  }
];

// Combine all data
const db = {
  members,
  spaces,
  posts,
  comments,
  events,
  notifications
};

// Write to db.json
const dbPath = path.join(__dirname, '..', 'db.json');
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log('✅ Mock data generated successfully!');
console.log(`📝 Written to: ${dbPath}`);
console.log(`\nData summary:`);
console.log(`  - ${members.length} members`);
console.log(`  - ${spaces.length} spaces`);
console.log(`  - ${posts.length} posts`);
console.log(`  - ${comments.length} comments`);
console.log(`  - ${events.length} events`);
console.log(`  - ${notifications.length} notifications`);
