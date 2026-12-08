import { style } from "@vanilla-extract/css";

const addPasskeyButtonStyles = style({
    width: "fit-content"
});

const registerFormStyles = style({
    marginBlock: "0.5em"
});

const registerButtonContainerStyles = style({
    display: "flex",
    gap: "0.5em",
    marginBlock: "1em"
});

export { addPasskeyButtonStyles, registerFormStyles, registerButtonContainerStyles };
