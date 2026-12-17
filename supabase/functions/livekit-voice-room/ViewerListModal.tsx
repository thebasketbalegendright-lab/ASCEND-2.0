import React from 'react';
import type { ActiveViewer } from './useStreamPresence';

interface ViewerListProps {
  viewers: ActiveViewer[];
  onClose: () => void;
  onSelectViewer?: (viewer: ActiveViewer) => void;
}

export const ViewerList: React.FC<ViewerListProps> = ({
  viewers,
  onClose,
  onSelectViewer,
}) => {
  return (
    <div className="w-72 rounded-xl border border-cyan-500/40 bg-[#050c17]/95 p-3 text-white shadow-[0_0_24px_rgba(0,212,255,0.2)] backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between border-b border-cyan-500/20 pb-1.5">
        <span className="text-xs font-extrabold tracking-wider text-cyan-300 uppercase">
          LIVE VIEWERS ({viewers.length})
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer list"
          className="grid h-6 w-6 place-items-center rounded border border-cyan-500/30 text-xs font-bold text-cyan-400 hover:border-cyan-300 hover:text-white"
        >
          ✕
        </button>
      </div>

      {viewers.length === 0 ? (
        <p className="py-4 text-center text-xs text-cyan-200/60">
          No viewers connected yet
        </p>
      ) : (
        <ul className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
          {viewers.map((viewer) => (
            <li key={viewer.key}>
              <button
                type="button"
                onClick={() => onSelectViewer?.(viewer)}
                className="flex w-full items-center justify-between rounded-lg border border-cyan-500/20 bg-[#081322]/90 px-2.5 py-1.5 text-left transition hover:border-cyan-400/60"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {viewer.avatarUrl ? (
                    <img
                      src={viewer.avatarUrl}
                      alt=""
                      className="h-6 w-6 shrink-0 rounded-full border border-cyan-400/50 object-cover"
                    />
                  ) : (
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/10 text-[9px] font-black text-cyan-200">
                      {viewer.handle.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span className="truncate text-xs font-bold text-cyan-100">
                    {viewer.handle}
                  </span>
                </div>
                <span className="ml-2 rounded border border-cyan-500/30 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-cyan-300 uppercase">
                  {viewer.role}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};