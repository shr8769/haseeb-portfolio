import { cn } from '@/utils/cn';
import profileImg from '../assets/profile-square.jpeg';

interface ProfileImagePlaceholderProps {
    className?: string;
    style?: React.CSSProperties;
}

export function ProfileImagePlaceholder({ className, style }: ProfileImagePlaceholderProps) {
    return (
        <div className={cn("relative", className)} style={style}>
            {/* Gradient Background Square */}
            <div
                className={cn(
                    "w-40 h-40 md:w-52 md:h-52 rounded-2xl",
                    "bg-gradient-to-br from-violet-500/30 via-purple-500/20 to-indigo-500/30",
                    "flex items-center justify-center",
                    "animate-pulse-slow"
                )}
                style={{ boxShadow: '0 0 60px -15px rgba(139, 92, 246, 0.3)' }}
            >
                {/* Inner glow effect */}
                <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-violet-400/10 to-indigo-400/10" />

                {/* Profile Image */}
                <div className="relative z-10 w-32 h-32 md:w-44 md:h-44 rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
                    <img
                        src={profileImg}
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Subtle outer glow ring */}
            <div
                className={cn(
                    "absolute -inset-3 rounded-2xl",
                    "bg-gradient-to-r from-violet-500/20 via-purple-500/15 to-indigo-500/20",
                    "blur-2xl -z-10",
                    "animate-pulse-slow"
                )}
                style={{
                    opacity: 0.5,
                    boxShadow: '0 0 80px -20px rgba(139, 92, 246, 0.4)'
                }}
            />
        </div>
    );
}
