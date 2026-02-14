export function SiteFooter() {
  return (
    <footer id="contact" className="py-16 text-center">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        I bet what you see!
      </p>
      <p className="mt-4 text-lg font-medium text-foreground md:text-xl">
        Reach me via{" "}
        <a
          href="mailto:ibrahimraimi.tech@gmail.com"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          email
        </a>
        ,{" "}
        <a
          href="https://twitter.com/ibrahimraimi_"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          Twitter
        </a>
        , or{" "}
        <a
          href="https://linkedin.com/in/ibrahimraimi"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          LinkedIn
        </a>
        .
      </p>
    </footer>
  );
}
