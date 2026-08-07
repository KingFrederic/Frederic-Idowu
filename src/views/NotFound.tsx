import { Home } from "lucide-react";
import { useRouter } from "@/lib/router";
import { GlassButton } from "@/components/primitives";
import { View } from "@/components/View";

export function NotFound({ direction }: { direction: number }) {
  const { navigate } = useRouter();
  return (
    <View direction={direction} className="grid min-h-[80vh] place-items-center pt-24 pb-16">
      <div className="text-center">
        <div className="font-semibold" style={{ fontSize: 56, letterSpacing: "-0.03em", color: "var(--text-faint)" }}>
          404
        </div>
        <p className="mt-2" style={{ fontSize: 15, color: "var(--text-secondary)" }}>
          This page hasn’t taken shape yet.
        </p>
        <GlassButton onClick={() => navigate({ name: "home" })} variant="solid" className="mt-6" style={{ height: 50 }}>
          <Home size={17} strokeWidth={2} /> Back to the card
        </GlassButton>
      </div>
    </View>
  );
}
