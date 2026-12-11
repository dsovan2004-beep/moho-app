import {SPOTLIGHTS,spotlightConfigErrors} from '../lib/sponsorships'
const errors=spotlightConfigErrors(SPOTLIGHTS)
if(errors.length){for(const error of errors)console.error(error);process.exitCode=1}
else console.log(`Sponsorship configuration checked: ${SPOTLIGHTS.length} configured campaigns. This does not verify payment, buyer consent or live delivery.`)
