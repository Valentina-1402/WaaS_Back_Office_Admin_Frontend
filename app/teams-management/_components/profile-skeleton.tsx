const ProfileSkeleton = () => {
  return (
    <div className="flex items-center gap-x-8 p-6 rounded-md shadow-sm animate-pulse">
      {/* Left section: avatar and details */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gray-300" />

        {/* Name, email, joined */}
        <div className="space-y-2">
          <div className="h-4 w-32 bg-gray-300 rounded" />
          <div className="h-4 w-40 bg-gray-200 rounded" />
          <div className="h-3 w-20 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Right section: ID and Role */}
      <div className="flex gap-8">
        <div>
          <div className="h-6 w-64 bg-gray-200 rounded-md" />
          <div className="h-6 w-64 bg-gray-200 rounded-md" />
        </div>
        <div>
          <div className="h-6 w-64 bg-gray-200 rounded-md" />
          <div className="h-6 w-64 bg-gray-200 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default ProfileSkeleton;
