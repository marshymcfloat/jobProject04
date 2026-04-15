import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Branded RAW MATTER error fallback — catches any render error in the
 * subtree so a single broken component doesn't blank the entire page.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log only in dev — production should ship this to a real error tracker
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error, info);
    }
  }

  private reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-[100svh] bg-char text-bone grain relative overflow-hidden flex items-center justify-center px-8">
        <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-bone/30 pointer-events-none" />
        <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-bone/30 pointer-events-none" />
        <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-bone/30 pointer-events-none" />
        <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-bone/30 pointer-events-none" />

        <div className="max-w-xl w-full text-center">
          <div className="mono-label text-rust mb-6 flex items-center justify-center gap-3">
            <span className="w-2 h-2 bg-rust" />
            <span>— UNEXPECTED ERROR</span>
            <span className="w-2 h-2 bg-rust" />
          </div>
          <h1
            className="display text-bone text-balance mb-6"
            style={{
              fontSize: "clamp(2rem, 5vw, 5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
            }}
          >
            Noe gikk galt.
            <br />
            <span className="text-tannin">Something broke.</span>
          </h1>
          <p className="text-bone/80 text-base md:text-lg font-medium leading-relaxed mb-10">
            Prøv å laste siden på nytt, eller ring oss direkte på{" "}
            <a
              href="tel:+4792042691"
              className="text-rust hover:text-bone transition-colors duration-300"
            >
              920 42 691
            </a>
            .
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                this.reset();
                window.location.href = "/";
              }}
              className="btn-raw"
            >
              <span>Tilbake til forsiden</span>
              <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </main>
    );
  }
}
