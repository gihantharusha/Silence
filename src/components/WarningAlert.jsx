const WarningAlert = ({negativeButtonFun, positiveButtonFun, title, content, negativeButtonText, positiveButtonText}) => {
  return (
    <div
      style={{
        backgroundColor: "var(--form-background-color)",
        padding: 16,
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        alignItems: "center",
      }}
    >
      <h1 className="section-title">{title}</h1>
      <p>{content}</p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          width: "100%",
          gap: 8,
        }}
      >
        <button
          className="text-button button"
          onClick={negativeButtonFun}
        >
          {negativeButtonText}
        </button>
        {/* <hr style={{opacity: 0.5}} /> */}
        <button
          className="text-button button"
          style={{ backgroundColor: "var(--red-color)" }}
          onClick={positiveButtonFun}
        >
          {positiveButtonText}
        </button>
      </div>
    </div>
  );
}

export default WarningAlert