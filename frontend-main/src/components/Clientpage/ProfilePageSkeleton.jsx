import { Search } from "lucide-react"; // Make sure to import this icon
import { useNavigate } from "react-router-dom"; // Import for navigation

// A reusable helper component for the pulsing effect
const Skeleton = ({ className }) => <div className={`bg-gray-200 rounded-md animate-pulse ${className}`} />;

const ProfilePageSkeleton = () => {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-[520px] mx-auto p-4">
				{/* Header Skeleton */}
				<header className="flex justify-between items-center mb-6 px-1">
					<Skeleton className="w-24 h-9 rounded-full" />
					<div className="flex items-center gap-2">
						<Skeleton className="w-9 h-9 rounded-lg" />
						<Skeleton className="w-9 h-9 rounded-full" />
					</div>
				</header>

				{/* Profile Info Skeleton */}
				<div className="flex flex-col items-center mb-6 text-center">
					<Skeleton className="w-32 h-32 rounded-full mb-4" />
					<Skeleton className="w-48 h-7 mb-2" />
					<Skeleton className="w-64 h-5" />
				</div>

				{/* Social Icons Skeleton */}
				<div className="grid grid-cols-5 sm:grid-cols-6 gap-3 my-4 mb-6">
					{Array.from({ length: 5 }).map((_, i) => (
						<Skeleton key={i} className="w-9 h-9 rounded-full mx-auto" />
					))}
				</div>

				{/* Tabs Skeleton */}
				<div className="flex items-center justify-center gap-4 mb-6 border-b">
					<Skeleton className="w-20 h-10" />
					<Skeleton className="w-20 h-10" />
				</div>

				{/* Content Cards Skeleton */}
				<div className="space-y-4">
					{Array.from({ length: 3 }).map((_, i) => (
						<Skeleton key={i} className="w-full h-24 rounded-2xl" />
					))}
				</div>
			</div>
		</div>
	);
};
export default ProfilePageSkeleton;