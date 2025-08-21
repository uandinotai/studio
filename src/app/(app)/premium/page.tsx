import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Gem, ShieldCheck, Star, Eye } from 'lucide-react';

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
        title: "Unblur Explicit Images & Messages",
        description: "View all content without restrictions, including blurred images and contact information shared in chats."
    },
    {
        icon: Gem,
        title: "Premium Badge",
        description: "Stand out from the crowd with an exclusive premium badge on your profile."
    }
]

export default function PremiumPage() {
  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 min-h-full bg-gradient-to-br from-background via-background to-accent/10">
        <div className="max-w-4xl mx-auto w-full">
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
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
