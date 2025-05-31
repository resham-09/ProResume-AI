
export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  bio?: string;
  avatarUrl?: string; // URL to the user's avatar image
}

// Example initial/mock user data
export const initialUserProfileData: UserProfile = {
  id: 'user123',
  displayName: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  bio: 'Frontend developer passionate about creating intuitive user experiences.',
  avatarUrl: 'https://placehold.co/100x100.png',
};
