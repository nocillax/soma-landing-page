const SomaLogo = ({
    color = "currentColor",
    size = 32,
    className = "",
}: {
    color?: string;
    size?: number;
    className?: string;
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        {/* Base platform */}
        <path
            d="M80 460 L432 460 L450 480 L62 480 Z"
            fill={color}
        />
        <path
            d="M95 440 L417 440 L432 460 L80 460 Z"
            fill={color}
            opacity={0.85}
        />
        {/* Top entablature */}
        <path
            d="M62 32 L450 32 L450 55 L62 55 Z"
            fill={color}
        />
        <path
            d="M75 55 L437 55 L432 80 L80 80 Z"
            fill={color}
            opacity={0.85}
        />
        {/* Left column */}
        <path
            d="M110 80 L150 80 L145 440 L115 440 Z"
            fill={color}
        />
        {/* Fluting on left column */}
        <path
            d="M122 85 L125 85 L123 435 L120 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M132 85 L135 85 L133 435 L130 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M142 85 L145 85 L143 435 L140 435 Z"
            fill={color}
            opacity={0.6}
        />
        {/* Center column */}
        <path
            d="M236 80 L276 80 L271 440 L241 440 Z"
            fill={color}
        />
        {/* Fluting on center column */}
        <path
            d="M248 85 L251 85 L249 435 L246 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M258 85 L261 85 L259 435 L256 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M268 85 L271 85 L269 435 L266 435 Z"
            fill={color}
            opacity={0.6}
        />
        {/* Right column */}
        <path
            d="M362 80 L402 80 L397 440 L367 440 Z"
            fill={color}
        />
        {/* Fluting on right column */}
        <path
            d="M374 85 L377 85 L375 435 L372 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M384 85 L387 85 L385 435 L382 435 Z"
            fill={color}
            opacity={0.6}
        />
        <path
            d="M394 85 L397 85 L395 435 L392 435 Z"
            fill={color}
            opacity={0.6}
        />
        {/* Column capitals - left */}
        <path
            d="M105 75 L155 75 L150 80 L110 80 Z"
            fill={color}
            opacity={0.9}
        />
        {/* Column capitals - center */}
        <path
            d="M231 75 L281 75 L276 80 L236 80 Z"
            fill={color}
            opacity={0.9}
        />
        {/* Column capitals - right */}
        <path
            d="M357 75 L407 75 L402 80 L362 80 Z"
            fill={color}
            opacity={0.9}
        />
    </svg>
);

export default SomaLogo;
