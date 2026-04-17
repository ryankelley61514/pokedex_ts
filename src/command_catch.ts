import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if(args.length !== 1){
    throw new Error("Usage: catch <pokemon-name>");
  }

  const pokemonName = args[0];
  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const baseXPCap = 325; // This is the capped experience value to normalize catch rates
  const cappedXP = Math.min(pokemon.base_experience, baseXPCap); // Cap the base experience to prevent extremely low catch rates for high XP Pokemon
  const catchRate = 1 - (cappedXP / (baseXPCap + 1)); // Higher base experience means harder to catch

  if (Math.random() < catchRate) { 
    state.caughtPokemon[pokemon.name] = pokemon;
    console.log(`${pokemonName} was caught!`);
  } else {
    console.log(`${pokemonName} escaped!`);
  }
  
}
