import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  if(Object.keys(state.caughtPokemon).length === 0){
    console.log("you have not caught any pokemon");
    return;
  }
  console.log("Your Pokedex:");
  for (const [name, pokemon] of Object.entries(state.caughtPokemon)) {
    console.log(`    - ${pokemon.name}`);
  }
}
