import { ChatLayout } from "@/components/chat-layout";
import { matches, currentUser } from "@/lib/data";

export default function MatchesPage() {
    return <ChatLayout matches={matches} currentUser={currentUser} defaultSelectedMatchId={matches[0]?.id} />
}
