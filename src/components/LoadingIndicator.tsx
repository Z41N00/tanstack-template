export const LoadingIndicator = () => (
  <div className="px-6 py-6 z41n-message-assistant">
    <div className="flex items-start w-full max-w-3xl gap-4 mx-auto">
      <div className="relative flex-shrink-0 w-8 h-8">
        <div className="absolute inset-0 rounded-lg z41n-badge animate-[spin_2s_linear_infinite]"></div>
        <div className="absolute inset-[2px] rounded-lg z41n-panel flex items-center justify-center">
          <div className="relative flex items-center justify-center w-full h-full rounded-lg z41n-badge">
            <div className="absolute inset-0 rounded-lg z41n-badge animate-pulse"></div>
            <span className="relative z-10 text-sm font-medium text-white">
              Z41N
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-lg font-medium z41n-muted">
          Thinking
        </div>
        <div className="flex gap-2">
          <div
            className="w-2 h-2 rounded-full bg-purple-400 animate-[bounce_0.8s_infinite]"
            style={{ animationDelay: '0ms' }}
          ></div>
          <div
            className="w-2 h-2 rounded-full bg-fuchsia-400 animate-[bounce_0.8s_infinite]"
            style={{ animationDelay: '200ms' }}
          ></div>
          <div
            className="w-2 h-2 rounded-full bg-purple-300 animate-[bounce_0.8s_infinite]"
            style={{ animationDelay: '400ms' }}
          ></div>
        </div>
      </div>
    </div>
  </div>
); 
