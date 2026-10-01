export function FluentWaitIndicator({waiting}: { waiting: boolean }) {
    if (!waiting) return null;

    return (
        <div className="fluent-wait-anchor">
            <div className="fluent-wait">
                <div className="fluent-progress-ring"/>
            </div>
        </div>
    );
}
