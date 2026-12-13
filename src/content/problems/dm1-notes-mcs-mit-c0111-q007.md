---
id: "dm1-notes-mcs-mit-c0111-q007"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 7
question_label: "4.7"
points: null
language: "en"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q007.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 128-129)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Subset take-away is a two player game played with a finite set $A$ of numbers. Players alternately choose nonempty subsets of $A$ with the conditions that a player may not choose

- the whole set $A$, or
- any set containing a set that was named earlier.

The first player who is unable to move loses the game.

For example, if the size of $A$ is one, then there are no legal moves and the second player wins. If $A$ has exactly two elements, then the only legal moves are the two one-element subsets of $A$. Each is a good reply to the other, and so once again the second player wins.

The first interesting case is when $A$ has three elements. This time, if the first player picks a subset with one element, the second player picks the subset with the other two elements. If the first player picks a subset with two elements, the second player picks the subset whose sole member is the third element. In both cases, these moves lead to a situation that is the same as the start of a game on a set with two elements, and thus leads to a win for the second player.

Verify that when $A$ has four elements, the second player still has a winning strategy.

## Hint

Track the collection of sets named so far. A position is losing for the player to move when every legal move hands the opponent a winning position, and winning when some legal move leaves the opponent in a losing position. Work backward from the end of the game, or run the recursion exhaustively on a computer.

## Solution

A position is the set $N$ of sets named so far. A move is a nonempty proper subset $S \subsetneq A$ with $S \not\supseteq T$ for every $T \in N$. The position is a loss for the player to move when no legal move exists or, recursively, when every legal move leads to a win for the opponent:
$$\operatorname{win}(N) \iff \exists S \text{ legal}: \lnot \operatorname{win}(N \cup \{S\}).$$
This recursion terminates because each move blocks at least $S$ and all of its supersets, so the number of legal moves strictly decreases.

Running the recursion for $A = \{0,1,2,3\}$ shows that $\operatorname{win}(\emptyset)$ is false: the first player has no move that avoids a winning reply, so the second player wins. The opening replies are:

- against a one-element set $\{a\}$, or its complement $A - \{a\}$, reply with the complementary set. Both named sets then leave exactly the nonempty proper subsets of a three-element set, which is the three-element game, a loss for the player to move (as the text argues).
- against a two-element set $\{a, b\}$, reply with a two-element set such as $\{a, c\}$ sharing exactly one element with it. The resulting position is again a loss for the player to move.

After the opening, the second player continues by always choosing a move that leaves a losing position for the opponent, which exists at every turn by the recursion above. The attached script runs the full recursion over the reachable positions and asserts that the initial position is losing, so the strategy covers every possible continuation.

## Rubric Notes

(No rubric exists for this unit.)
