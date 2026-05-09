import { useState, useActionState } from "react";
import "./Main.css";

function Main() {
	const [ingredients, setIngredients] = useState([]);
	const [inputValue, setInputValue] = useState("");

	const addIngredient = async (prevState, formData) => {
		const ingredient = formData.get("ingredient")?.toString().trim();
		if (ingredient) {
			setIngredients([...ingredients, ingredient]);
			return "";
		}
		return prevState;
	};

	const [state, formAction, isPending] = useActionState(addIngredient, "");

	return (
		<main>
			<form className="ingredient-form" action={formAction}>
				<input
					type="text"
					className="ingredient-input"
					placeholder="e.g. oregano"
					name="ingredient"
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					disabled={isPending}
				/>
				<button type="submit" className="add-button" disabled={isPending}>
					{isPending ? "Adding..." : "+ Add ingredient"}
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
