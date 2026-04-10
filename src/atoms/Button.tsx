import styled, {keyframes} from "styled-components";


export const pulseKeyframes = keyframes`
    from {
        background-color: red;
    }
    to {
        background-color: blue;
    }
`
const BaseButton = styled.button`
    background: white;
    padding: 8px 16px;
    cursor: pointer;
    border: none;
    animation: ${pulseKeyframes} 1s infinite;
`
export const StartButton = styled.button`
    background-color:green;
`;

export const PrimaryButton = styled.button<{
    isOnHomePage?: boolean;
}>`
    color: white;
    padding: 8px 12px;

    background: ${(props) => {
        return props.theme.is_dark_theme ? props.theme.colors.primary : props.theme.colors.secondary;
    }} 
    
    &:hover ${StartButton} {
        background-color:blue;
    }
    ; 
`;

export const SecondaryButton = styled(BaseButton)`
    background-color: ${(props) => props.theme.colors.secondary};
`;

export const ErrorButton = styled(BaseButton)`
    background-color: red;
`;