/** Game state for Warung Malam. */
export function createWorld() {
  const world = {
    screen: 'title', // title | play | win
    dialogue: '',
    flags: {
      hasMortar: false,
      hasChili: false,
      recipeFound: false,
    },
    reset() {
      this.screen = 'title';
      this.dialogue = '';
      this.flags.hasMortar = false;
      this.flags.hasChili = false;
      this.flags.recipeFound = false;
    },
  };
  return world;
}
