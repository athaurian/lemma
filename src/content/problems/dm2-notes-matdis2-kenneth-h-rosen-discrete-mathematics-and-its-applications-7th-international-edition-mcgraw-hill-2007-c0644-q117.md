---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q117"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 117
question_label: "Supp. #50"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. Show that if $(S, \preceq)$ has a greatest element $b$, then a winning strategy for Chomp on this poset exists. [Hint: Generalize the argument in Example 12 in Section 1.8.]

## Hint

Use a strategy-stealing argument. If the second player could win, look at what happens after the first player removes only the greatest element, and show that the second player's winning reply would have been a winning first move as well.

## Solution

The game is finite, so one of the two players has a winning strategy. Suppose, for contradiction, that the second player has a winning strategy.

The first player removes the single element $b$ (a legal move, since $b$ is the greatest element and nothing lies above it). The second player now faces the poset $S' = S \setminus \{b\}$, which is a losing position for the player to move by the assumption, so the first player would lose from here. But the second player, to win, must have a winning reply $x \in S'$, removing $x$ and all elements above it in $S'$.

In the original game, the first player could have chosen $x$ immediately: since $b$ is the greatest element, $b$ lies above $x$, so the move at $x$ removes exactly the same set as in $S'$ together with $b$. That would have been a winning first move, contradicting the assumption that the second player wins. Therefore the first player has a winning strategy.
