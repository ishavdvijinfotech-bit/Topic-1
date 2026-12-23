function EventDemo() {

    function handleCardClick(e) {
        console.log("Card Clicked");

        console.log("e.target:", e.target);

        console.log("e.currentTarget:", e.currentTarget);

        console.log("e.nativeEvent:", e.nativeEvent);
    }

    function handleButtonClick(e) {
        console.log("Button Clicked");

        console.log("e.target:", e.target);

        console.log("e.currentTarget:", e.currentTarget);

        console.log("e.nativeEvent:", e.nativeEvent);
    }

    return (
        <div
            onClick={handleCardClick}
            style={{
                border: "2px solid black",
                padding: "30px",
                width: "300px",
                cursor: "pointer"
            }}
        >
            <h2>My Clickable Card</h2>

            <p>Click anywhere inside this card.</p>

            <button onClick={handleButtonClick}>
                Click Me
            </button>

        </div>
    );
}

export default EventDemo;