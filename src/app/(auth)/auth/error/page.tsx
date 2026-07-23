import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AuthErrorPage() {
  return (
    <Card>
      <CardContent className="pt-6 text-center space-y-4">
        <h2 className="text-xl font-bold">Authentication Error</h2>
        <p className="text-muted-foreground">Something went wrong during authentication.</p>
        <Button asChild>
          <Link href="/auth/login">Try Again</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
