---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

5. Player R has two playing cards: a black ace and a red four. Player C also has two cards: a black two and a red three. Each player secretly selects one of his or her cards. If both selected cards are the same color, player C pays player R the sum of the face values in dollars. If the cards are different colors, player R pays player C the sum of the face values. What are optimal strategies for both players, and what is the value of the game?

## Hint

Build the $2 \times 2$ payoff matrix to player R: rows are R's cards (black ace, red four), columns are C's cards (black two, red three), and same color means a positive payoff equal to the sum of the face values.

## Solution

The payoff matrix (to player R) is
$$A = \begin{bmatrix} 3 & -4 \\ -6 & 7 \end{bmatrix},$$
since black ace (1) against black two (2) pays $1 + 2 = 3$, black ace against red three pays $-(1+3) = -4$, red four against black two pays $-(4+2) = -6$, and red four against red three pays $4 + 3 = 7$.

There is no saddle point: the row minima are $-4$ and $-6$, while the column maxima are $3$ and $7$. With
$$D = 3 + 7 + 4 + 6 = 20,$$
Theorem 10.6.2 gives
$$p^* = \left(\frac{7 + 6}{20}, \frac{3 + 4}{20}\right) = \left(\frac{13}{20}, \frac{7}{20}\right), \qquad q^* = \left(\frac{7 + 4}{20}, \frac{3 + 6}{20}\right) = \left(\frac{11}{20}, \frac{9}{20}\right),$$
and the value of the game is
$$v = \frac{3 \cdot 7 - (-4)(-6)}{20} = \frac{21 - 24}{20} = -\frac{3}{20}.$$
So player R should play the black ace with probability $\frac{13}{20}$, and player C should play the black two with probability $\frac{11}{20}$. The value is $-\frac{3}{20}$ dollars per play, a slight advantage for player C.
