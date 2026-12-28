import {Component, type ReactNode} from "react";

// A page's code that cannot be fetched (offline, or replaced by a newer release) must not blank the site.
class LoadBoundary extends Component<{text: string; reload: string; children: ReactNode}, {failed: boolean}> {
  state = {failed: false};

  static getDerivedStateFromError() {
    return {failed: true};
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <p>{this.props.text}</p>
        <button type="button" className="neu neu-convex rounded-full px-4 py-2" onClick={() => location.reload()}>{this.props.reload}</button>
      </div>
    );
  }
}

export default LoadBoundary;
