import React, { ReactNode } from "react";

export interface ButtonProps {
    onClick?: () => void;
    children: ReactNode;
    disabled?: boolean;
}

export interface HandleProps {
}

export interface UIKit {
    Button: React.FC<ButtonProps>;
    Handle: React.FC<HandleProps>;
}