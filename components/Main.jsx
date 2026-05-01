import "./Main.css";

function Main() {
	return (
		<main>
			<form className="ingredient-form">
				<input
					type="text"
					className="ingredient-input"
					placeholder="e.g. oregano"
				/>
				<button type="submit" className="add-button">
					+ Add ingredient
				</button>
			</form>
		</main>
	);
}

export default Main;
