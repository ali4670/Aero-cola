import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', background: '#000', color: '#fff', height: '100vh', overflow: 'auto', fontFamily: 'monospace' }}>
          <h1 style={{ color: '#FF3B30' }}>CRITICAL SYSTEM FAILURE</h1>
          <p>The AERO-COLA engine has encountered an unrecoverable error.</p>
          <hr style={{ borderColor: '#333', margin: '20px 0' }} />
          <pre style={{ background: '#111', padding: '20px', borderRadius: '10px', color: '#FF3B30' }}>
            {this.state.error?.toString()}
          </pre>
          <pre style={{ opacity: 0.6, fontSize: '12px' }}>{this.state.error?.stack}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
