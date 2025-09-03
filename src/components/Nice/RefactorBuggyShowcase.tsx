import PaperUI from './mui/PaperUI'
import TitleUI from './mui/Content/title/Title'
import ButtonSend from './mui/Content/button/ButtonSend'
import ButtonDelete from "./mui/Content/button/ButtonDelete"

import BoxUI from './mui/Content/box/BoxUI'
import TextFieldUI from './mui/Content/textfield/TextFieldUI'

interface BuggyShowcaseProps {
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning"


    title: string
    buttonLabelSend: string
    buttonLabelDelete: string
    onButtonClickSend?: () => void
    onButtonClickDelete?: ()=> void
    note: string

    textField : string,
    textFieldSpan : string,
    iconField : string

}

const clickSend = ()=> console.log("OK")
const clickDelete = ()=> console.log("ELIMINADO JE JE")

export default function BuggyShowcaseRefactor ({
        color = "primary",

        title = 'Titulo :)',


        buttonLabelSend = "ENVIAR",
        buttonLabelDelete = "ELIMINAR",
        onButtonClickSend = clickSend,
        onButtonClickDelete = clickDelete,
        note = "Sole se que no se nada",

        textField = "Example",
        textFieldSpan = "Span <<<<<<<|>>>>>>>>>",
        iconField = "tabler:alien-filled"

    }: BuggyShowcaseProps ){

    return (
        <>
            <PaperUI elevation={8} color='secondary'>
                <TitleUI title={title} color='primary'></TitleUI>
                <BoxUI sm='column' xs='column'>
                    <TextFieldUI color={color} icon={iconField} span={textFieldSpan} text={textField}></TextFieldUI>
                    <BoxUI sm='row' xs='column'>
                        <ButtonSend onButtonClick={onButtonClickSend} textContend={buttonLabelSend} color={color} ></ButtonSend>
                        <ButtonDelete onButtonClick={onButtonClickDelete} textContend={buttonLabelDelete} color={color}></ButtonDelete>    
                    </BoxUI>
                </BoxUI>
                <TitleUI title={note} color='primary'></TitleUI>
            </PaperUI>
    
        </>
    )
}