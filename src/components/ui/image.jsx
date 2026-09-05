import * as React from "react";

// Standard image primitive for locally hosted or third-party assets. Asset
// optimization is handled by Amplify's CDN rather than a platform-specific
// media URL transformer.
const Image = React.forwardRef(({ fittingType = "fill", className, style, ...props }, ref) => (
  <img
    ref={ref}
    className={className}
    style={{ objectFit: fittingType === "fit" ? "contain" : "cover", ...style }}
    {...props}
  />
));

Image.displayName = "Image";

export { Image };
