/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function EmailValidation(clientAPI) {

    if ((clientAPI.evaluateTargetPath('#Control:FCEmail/#Value').indexOf('@')) === -1) {
        return false;
    } else {
        return true;
    }
}
