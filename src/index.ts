/**
 * Entry point. Replace this with whatever the user asked for.
 *
 * Run it with `npm start`. Anything printed here shows up in the user's
 * Output panel, so print what they asked for — not progress chatter.
 */
export async function main(argv: string[]): Promise<void> {
  console.log("Hello from your Buildra tool!");
  if (argv.length > 0) {
    console.log(`You passed: ${argv.join(", ")}`);
  }
}

await main(process.argv.slice(2));
