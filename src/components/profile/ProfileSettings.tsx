import React from 'react';
import { UserProfile } from '../../types';
import { Input, Button } from '../ui';

interface ProfileSettingsProps {
    user: UserProfile;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user }) => {
    return (
        <div className="space-y-10 animate-fade-in">
            <h3 className="text-xl font-light text-gray-900 tracking-wide uppercase mb-6">Settings</h3>

            {/* Account Details Form */}
            <div className="space-y-6 max-w-lg">
                <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" type="text" defaultValue="Alex" />
                    <Input label="Last Name" type="text" defaultValue="Doe" />
                </div>
                <Input label="Email" type="email" defaultValue={user.email} />
                <div className="pt-4">
                    <Button>Save Changes</Button>
                </div>
            </div>

            <div className="border-t border-gray-100 pt-10">
                <h4 className="text-sm font-medium text-gray-900 mb-4">Password</h4>
                <Button variant="ghost" className="!p-0 !text-gray-500 !font-normal">
                    Reset Password
                </Button>
            </div>
        </div>
    );
};

export default ProfileSettings;
