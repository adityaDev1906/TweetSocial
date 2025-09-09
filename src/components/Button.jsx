import React from 'react'

export default function Button({
    children,
    type="button",
    bgColor = "bg-blue-600",
    textColor = "text-white",
    className = '',
    ...props
}) {
  return (
    <button className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props}>
        {children}
    </button>
    // the component is placed somewhere and its state needed to be used somewhere else but the reference is required at another place then forwardRef come into picture
  );
}

//export default Button