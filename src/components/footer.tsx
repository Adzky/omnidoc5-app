
export function Footer() {
  return (
    <footer className="flex items-center justify-center py-4 px-4 md:px-6 border-t bg-card">
      <p className="text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} omniDoc5. All rights reserved.
      </p>
    </footer>
  );
}
