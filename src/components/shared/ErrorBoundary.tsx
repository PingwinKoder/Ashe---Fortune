import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Map as MapIcon } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onRecoverToMap: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Nieoczekiwany błąd renderowania sceny.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[Ashe & Fortune] Błąd górnej sceny:', error, info);
  }

  private handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onRecoverToMap();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#2b1a12] to-[#1a100a] p-4">
          <div className="wood-card flex max-w-md flex-col items-center rounded-xl border-2 border-[#c95742] p-5 text-center shadow-2xl">
            <AlertTriangle className="mb-2 h-7 w-7 text-[#ff8a75]" />
            <h2 className="font-fantasy text-sm font-bold tracking-wider text-[#fae6bc] uppercase">
              Wystąpił błąd sceny
            </h2>
            <p className="mt-1.5 rounded bg-[#170e09]/85 px-3 py-1.5 text-xs text-[#e3c9a4]">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="brass-button mt-4 flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-extrabold tracking-wide uppercase"
            >
              <MapIcon className="h-4 w-4" />
              Wróć na Mapę
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
