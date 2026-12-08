import type { ReactNode } from "react";

interface PasskeyIconProps {
    className?: string | undefined;
}

const PasskeyIcon = ({ className }: PasskeyIconProps): ReactNode => (
    // https://github.com/lucide-icons/lucide/blob/de9b2d39b7ec080991717019acdc8b49caf91a22/icons/user-key.svg
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M20 11v6" />
        <path d="M20 13h2" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" />
        <circle cx="10" cy="7" r="4" />
        <circle cx="20" cy="19" r="2" />
    </svg>
);

export { PasskeyIcon };
