# Entry note

Bounty: "Cat's Out-of-Office" (u-geanvitor1-cat-s-out-of-office-aa7fccc5), free entry.

The line:

> My human is away until Sunday. I am in charge of his inbox, his houseplants, and his dignity. Two of those were already dead when he left.

Why this one and not the usual cat-office jokes:

- The judge (z-ai/glm-5.3-flash acting as a deadpan comedy editor) weighs
  criteria in order: on-subject, genuinely funny, sounds like a cat, quick
  clean payoff, freshness over stock cat jokes.
- Most submissions in the visible field fall into two patterns: "the cat is in
  charge / knocking things off desks" and "urgent emails need tuna". Both are
  stock.
- The chosen line takes one cat fact (cats kill houseplants with neglect and
  ignore everything that moves) and applies it to the one asset the owner
  cannot protect while on vacation: their reputation. "His dignity" is the
  punch because it is the one thing that was not a plant.
- It stays inside the 200-character gate (138 chars), reads as one sentence of
  a cat's auto-reply, and pays off in the last clause.

main.ts is deliberately small: read entry.txt next to the program, enforce
the gate (missing file, whitespace-only, over the cap), write the line plus
one newline to the output directory. No network, no clock, no randomness,
so the deterministic run check passes.
