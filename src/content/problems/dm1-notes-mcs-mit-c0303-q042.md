---
id: "dm1-notes-mcs-mit-c0303-q042"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 42
question_label: "8.42"
points: null
language: "en"
topics:
  - "sets"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 343 / book p. 335)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 8.3.1
    source: md_01/refs/mcs_mit.pdf
    page: 322
    excerpt: 'Definition 8.3.1. The class of recursive sets Recset is defined as follows: Base case: The empty set ; is a Recset. Constructor step: If S is a nonempty set of Recset’s, then S is a Recset. Since Recset is defined recursively, we know that we can use structural induction to prove things about it. This means that we can actually use structural induction to prove things about all sets, because the Foundation axiom implies that all sets are recursive sets: Theorem 8.3.2. The class Recset of recursive sets is the same as the class of all sets. Proof. Everything in Recset is a set by definition, so we need only show that every set is in Recset.'
  - kind: problem
    label: Problem 7.35
    id: dm1-notes-mcs-mit-c0264-q035

---

## Problem

In this problem, structural induction provides a simple proof about some utterly infinite objects.

Every pure set defines a two-person game in which a player's move consists of choosing any element of the game. The two players alternate moves, and a player loses when it is their turn to move and there is no move to make. That is, whoever moves to the empty set is a winner, because the next player has no move.

So we think of a set $R$ as the initial "board position" of a set game. The player who goes first in $R$ is called the Next player, and the player who moves second in $R$ is called the Previous player. When the Next player moves to an $S \in R$, the game continues with the new set game $S$ in which the Previous player moves first.

Prove by structural induction on the Definition 8.3.1 of recursive sets Recset that for every set game, either the Previous player or the Next player has a winning strategy.[^14]

[^14]: Set games are called "uniform" because the two players have the same objective: to leave the other player stuck with no move to make. In more general games, the two players have different objectives, for example, one wants to maximize the final payoff and the other wants to minimize it (Problem 7.35).

## Hint

At a position $R$, the Next player moves to some $S \in R$, and then the Previous player is the first player in $S$. So the Next player wins exactly when some $S \in R$ is won by its second player.

## Solution

Define $P(R)$ to be the statement: in the set game starting at $R$, either the Next player or the Previous player has a winning strategy. Prove $P(R)$ for all $R \in \text{Recset}$ by structural induction.

Base case. $R = \emptyset$. The Next player has no move and loses, so the Previous player wins. $P(\emptyset)$ holds.

Constructor step. Let $R$ be a nonempty set of Recsets. By induction, $P(S)$ holds for every $S \in R$.

For each $S \in R$, the game starting at $S$ has a winner: either the first player to move at $S$ or the second player to move at $S$ has a winning strategy.

Two cases.

- Some $S \in R$ is won by its second player. The Next player at $R$ moves to this $S$. After that move the Previous player is the first player at $S$, and by the choice of $S$ the second player at $S$ wins. The second player at $S$ is the Next player from $R$, so the Next player has a winning strategy.
- Every $S \in R$ is won by its first player. Whatever move the Next player at $R$ makes, landing on some $S \in R$, the Previous player becomes the first player at $S$ and wins. So the Previous player has a winning strategy.

In both cases one of the two players has a winning strategy, so $P(R)$ holds.

By Theorem 8.3.2 every set is in Recset, so the conclusion holds for every set game. Termination is guaranteed by the Foundation axiom: a play would otherwise give an infinite sequence $\cdots \in x_2 \in x_1 \in x_0$ of sets (Problem 8.40).
