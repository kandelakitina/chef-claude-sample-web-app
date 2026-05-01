import { useState, useRef } from "react";
import "./Main.css";

function Main() {
	const [ingredients, setIngredients] = useState([]);
	const inputRef = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (inputRef.current.value.trim()) {
			setIngredients([...ingredients, inputRef.current.value.trim()]);
			inputRef.current.value = "";
		}
	};

	return (
		<main>
			<form className="ingredient-form" onSubmit={handleSubmit}>
				<input
					type="text"
					className="ingredient-input"
					placeholder="e.g. oregano"
					ref={inputRef}
				/>
				<button type="submit" className="add-button">
					+ Add ingredient
				</button>
			</form>

			{ingredients.length > 0 && (
				<div className="ingredients-list">
					<h2>Ingredients on hand:</h2>
					<ul>
						{ingredients.map((ingredient) => (
							<li key={ingredient}>{ingredient}</li>
						))}
					</ul>
				</div>
			)}
		</main>
	);
}

export default Main;
