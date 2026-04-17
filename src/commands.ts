import { commandCatch } from "./command_catch.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandExit } from "./command_exit.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandPokedex } from "./command_pokedex.js";
import type { State } from "./state.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function getCommands(): Record<string, CLICommand> {
  return {
    catch: {
      name: "catch <pokemon-name>",
      description: "Catch a Pokemon by name. Usage: catch <pokemon-name>",
      callback: commandCatch,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    inspect: {
      name: "inspect <pokemon-name>",
      description: "Inspect a caught Pokemon. Usage: inspect <pokemon-name>",
      callback: commandInspect,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    explore: {
      name: "explore <location-name>",
      description: "List Pokemon found in the provided location. Usage: explore <location-name>",
      callback: commandExplore,
    },
    map: {
      name: "map",
      description: "Get the next page of locations",
      callback: commandMapForward,
    },
    mapb: {
      name: "mapb",
      description: "Get the previous page of locations",
      callback: commandMapBack,
    },
    pokedex: {
      name: "pokedex",
      description: "List all caught Pokemon",
      callback: commandPokedex,
    }
  };
}
