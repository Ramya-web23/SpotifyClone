import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="m-6 rounded-lg border border-coral/40 bg-coral/10 p-6">
          <h1 className="text-xl font-bold">Something went out of tune.</h1>
          <p className="mt-2 text-mist">Refresh the page or try again in a moment.</p>
        </div>
      );
    }

    return this.props.children;
  }
}
