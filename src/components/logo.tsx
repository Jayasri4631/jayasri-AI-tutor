import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 0C7.163 0 0 7.163 0 16C0 24.837 7.163 32 16 32C24.837 32 32 24.837 32 16C32 7.163 24.837 0 16 0ZM23.921 21.014L21.014 23.921L16 18.907L10.986 23.921L8.079 21.014L13.093 16L8.079 10.986L10.986 8.079L16 13.093L21.014 8.079L23.921 10.986L18.907 16L23.921 21.014Z"
          fill="hsl(var(--primary))"
        />
      </svg>
      <span className="text-2xl font-bold font-headline text-primary">TutorConnect</span>
    </div>
  );
}
