function BorderAnimated({ children }) {
  return (
    <div
      className="
    
    flex
    w-full
    h-full
    overflow-hidden
    rounded-2xl
    border
    border-transparent
    [--border-angle:0deg]
    animate-border
    [background:linear-gradient(45deg,#172033,#1e293b_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),rgba(71,85,105,.5)_80%,#6366f1_86%,#a5b4fc_90%,#6366f1_94%,rgba(71,85,105,.5))_border-box]
  "
    >
      {children}
    </div>
  );
}

export default BorderAnimated;
