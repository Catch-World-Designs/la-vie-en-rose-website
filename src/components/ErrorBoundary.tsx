import { Component, type ErrorInfo, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Link } from "@/lib/router";

interface Props {
  children: ReactNode;
  /** Compact fallback for a single section instead of the whole page. */
  compact?: boolean;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Something went wrong while rendering:", error, info.componentStack);
  }

  private retry = () => {
    if (this.props.compact) {
      this.setState({ hasError: false });
      return;
    }
    window.location.hash = "#/";
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    if (this.props.compact) {
      return (
        <div className="mx-auto my-12 max-w-md rounded-2xl border border-blush-200 bg-white p-8 text-center">
          <p className="font-display text-xl text-ink-900">This section could not be shown</p>
          <button
            type="button"
            onClick={this.retry}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-wine-600 px-5 text-[13px] font-medium text-white transition-colors hover:bg-wine-700"
          >
            <RotateCcw className="size-4" /> Try again
          </button>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-6 py-16 text-center">
        <div className="max-w-md">
          <p className="font-script text-5xl text-wine-600">Oops</p>
          <h1 className="mt-3 font-display text-[32px] text-ink-900">Something went wrong</h1>
          <p className="mt-3 text-ink-500">
            We could not display this page. Please try again, or call us at{" "}
            <a className="text-wine-700 underline underline-offset-4" href="tel:+15105270441">
              +1 (510) 527-0441
            </a>{" "}
            and we will be happy to help with your order.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.retry}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-wine-600 px-7 text-sm font-medium text-white transition-colors hover:bg-wine-700"
            >
              <RotateCcw className="size-4" /> Reload the page
            </button>
            <Link to="/" onClick={this.retry} className="inline-flex h-12 items-center rounded-full border border-wine-600/50 px-7 text-sm font-medium text-wine-700 transition-colors hover:bg-wine-600 hover:text-white">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
