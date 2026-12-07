import dayjs from "dayjs";
import jalaliday from "jalali-plugin-dayjs";

// The Jalali plugin must be extended exactly once, at module scope.
// Importing the plugin alone does not patch dayjs — `calendar()` only exists
// after `dayjs.extend`, and every date helper in this app goes through here.
dayjs.extend(jalaliday);

export default dayjs;
