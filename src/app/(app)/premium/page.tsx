import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Gem, ShieldCheck, Star, Eye, MessageSquare, Users } from 'lucide-react';

const freeFeatures = [
    {
        icon: MessageSquare,
        title: "Unlimited Chat",
        description: "Enjoy unlimited messaging with all of your matches, completely free."
    },
    {
        icon: Users,
        title: "Make Connections",
        description: "Connect with people who share your interests and values."
    }
]

const premiumFeatures = [
    {
        icon: Eye,
        title: "See Who Likes You",
        description: "Don't wait for a match. See everyone who has already liked your profile and start chatting instantly."
    },
    {
        icon: Star,
        title: "Advanced Filters",
        description: "Zero in on your perfect match with advanced filters for education, lifestyle habits, and more."
    },
    {
        icon: ShieldCheck,
        title: "Exchange Contact Info Safely",
        description: "We blur contact information like phone numbers and emails shared in chats to protect your privacy. Go premium to view them."
    },
    {
        icon: Gem,
        title: "Premium Badge",
        description: "Stand out from the crowd with an exclusive premium badge on your profile."
    }
]

const PaymentMethods = () => (
    <div className="flex flex-col items-center">
        <p className="text-sm text-muted-foreground mb-2">We accept:</p>
        <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" x2="12" y1="8" y2="8"/><line x1="3.95" x2="8.54" y1="6.06" y2="14"/><line x1="10.88" x2="15.46" y1="21.94" y2="14"/></svg>
             <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="32" height="32" className="fill-current text-foreground"><title>Google Pay</title><path d="M20.322 7.306a2.955 2.955 0 0 0-1.25-2.063 3.111 3.111 0 0 0-2.316-.603H7.242l-.01 0a2.95 2.95 0 0 0-2.146.883 3.036 3.036 0 0 0-.882 2.156v8.642a2.95 2.95 0 0 0 .882 2.146 3.036 3.036 0 0 0 2.146.882h8.504a3.02 3.02 0 0 0 2.21-.863 2.97 2.97 0 0 0 .9-2.193v-1.42l-.001-.004v-4.99a2.924 2.924 0 0 0-.882-2.146zm-2.146 7.828a1.517 1.517 0 0 1-1.073.442H7.242a1.474 1.474 0 0 1-1.073-.442 1.517 1.517 0 0 1-.442-1.073v-7.569c0-.408.163-.79.442-1.073a1.474 1.474 0 0 1 1.073-.442h9.524a1.517 1.517 0 0 1 1.073.442c.28.28.442.665.442 1.073zM14.63 12a2.63 2.63 0 1 1-5.26 0 2.63 2.63 0 0 1 5.26 0z"/></svg>
        </div>
    </div>
);


export default function PremiumPage() {
  return (
    <div className="flex flex-col items-center p-4 md:p-8 min-h-full bg-gradient-to-br from-background via-background to-accent/10 overflow-y-auto">
        <div className="max-w-4xl mx-auto w-full space-y-8">
             <Card className="shadow-xl shadow-primary/5 border-primary/20">
                <CardHeader className="text-center p-8">
                    <CardTitle className="text-3xl font-bold font-headline">What's Always Free?</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground mt-2">
                        The core of your dating experience is on us.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 gap-8">
                    {freeFeatures.map(feature => (
                       <div key={feature.title} className="flex gap-4">
                            <div className="flex-shrink-0 bg-primary/10 text-primary rounded-lg h-12 w-12 flex items-center justify-center">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{feature.title}</h3>
                                <p className="text-muted-foreground mt-1">{feature.description}</p>
                            </div>
                       </div>
                    ))}
                </CardContent>
            </Card>

            <Card className="shadow-2xl shadow-primary/10">
                <CardHeader className="text-center p-8">
                    <Gem className="mx-auto h-16 w-16 text-primary animate-pulse" />
                    <CardTitle className="text-4xl font-bold font-headline mt-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">UandiNotAi Premium</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground mt-2">
                        Unlock your full dating potential.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 gap-8">
                    {premiumFeatures.map(feature => (
                       <div key={feature.title} className="flex gap-4">
                            <div className="flex-shrink-0 bg-primary/10 text-primary rounded-lg h-12 w-12 flex items-center justify-center">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{feature.title}</h3>
                                <p className="text-muted-foreground mt-1">{feature.description}</p>
                            </div>
                       </div>
                    ))}
                </CardContent>
                <CardFooter className="flex flex-col items-center p-8 bg-muted/50">
                    <p className="text-4xl font-bold">$9.99 <span className="text-lg font-normal text-muted-foreground">/ week</span></p>
                    <Button size="lg" className="w-full max-w-xs mt-6 text-lg py-7 group">
                        Upgrade Now
                        <Gem className="ml-2 h-5 w-5 group-hover:animate-ping" />
                    </Button>
                    <p className="text-xs text-muted-foreground mt-4">Recurring billing. Cancel anytime.</p>
                    <div className="mt-6 w-full border-t pt-4">
                       <PaymentMethods />
                    </div>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
