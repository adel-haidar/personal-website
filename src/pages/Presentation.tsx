import Deck, {type Talk} from "@/talks/Deck";
import glassSteagall from "@/talks/glassSteagall";
import eudi from "@/talks/eudi";
import genossenschaft from "@/talks/genossenschaft";

const talks = {"glass-steagall": glassSteagall, "eudi-wallet": eudi, "genossenschaftsbanken": genossenschaft} satisfies Record<string, Talk>;

const Presentation = ({slug}: {slug: keyof typeof talks}) => <Deck talk={talks[slug]}/>;

export default Presentation;
