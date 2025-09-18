import React from "react";

type Props = { children: React.ReactNode };
type State = { error: Error | null };

export default class ErrorBoundary extends React.Component<Props, State> {
    state: State = { error: null };

    static getDerivedStateFromError(error: Error) {
        return { error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error("ErrorBoundary caught:", error, info);
    }

    handleReset = () => {
        this.setState({ error: null });
    };

    render() {
        if (this.state.error) {
            return (
                <div className="p-4 text-center">
                    <h1 className="text-lg font-bold mb-2">Something went wrong</h1>
                    <p className="text-sm text-gray-600 mb-3">{this.state.error.message}</p>
                    <button
                        onClick={this.handleReset}
                        className="px-3 py-1 bg-gray-800 text-white rounded text-sm"
                    >
                        Try again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
