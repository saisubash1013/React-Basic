export default function Tabs({children, buttons, ButonContainer}){
    //const ButtonContainer = butonContainer;
    return (
    <>
    <ButonContainer>
        {buttons}
    </ButonContainer>
    {children}
    </>
    )
}