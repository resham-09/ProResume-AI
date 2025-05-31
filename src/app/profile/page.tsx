
'use client';

import type { NextPage } from 'next';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserCircle2, Save } from 'lucide-react';
import type { UserProfile } from '@/types/user';
import { initialUserProfileData } from '@/types/user';

const ProfilePage: NextPage = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfileData);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // In a real application, you would save the userProfile data to a backend here.
    console.log('Saving profile:', userProfile);
    setIsEditing(false);
    // Add a toast notification for success (optional)
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserCircle2 className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-3xl font-bold text-primary">My Profile</h1>
            <p className="text-muted-foreground">Manage your account details and preferences.</p>
          </div>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
        )}
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Personal Information</CardTitle>
          <CardDescription>Update your personal details. This information will be private.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={userProfile.avatarUrl || 'https://placehold.co/100x100.png'} alt={userProfile.displayName} data-ai-hint="person avatar" />
              <AvatarFallback>{userProfile.displayName?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
            </Avatar>
            {isEditing && (
              <div className="flex-grow space-y-2">
                 <div>
                    <Label htmlFor="avatarUrl">Avatar URL</Label>
                    <Input
                        id="avatarUrl"
                        name="avatarUrl"
                        value={userProfile.avatarUrl || ''}
                        onChange={handleInputChange}
                        placeholder="https://example.com/avatar.png"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Enter a URL for your profile picture.</p>
                 </div>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                name="displayName"
                value={userProfile.displayName}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={userProfile.email}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              name="bio"
              value={userProfile.bio || ''}
              onChange={handleInputChange}
              placeholder="Tell us a little about yourself..."
              rows={4}
              disabled={!isEditing}
            />
          </div>
        </CardContent>
        {isEditing && (
          <CardFooter className="border-t px-6 py-4">
            <div className="flex justify-end gap-2 w-full">
                <Button variant="outline" onClick={() => { setIsEditing(false); setUserProfile(initialUserProfileData); /* Reset to initial or last saved state */ }}>Cancel</Button>
                <Button onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Save Changes</Button>
            </div>
          </CardFooter>
        )}
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
            <CardTitle className="font-headline">Account Settings</CardTitle>
            <CardDescription>Manage your subscription, notifications, and other account settings.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">Further account settings will be available here (e.g., change password, notification preferences, subscription management).</p>
            {/* Placeholder for more settings */}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
