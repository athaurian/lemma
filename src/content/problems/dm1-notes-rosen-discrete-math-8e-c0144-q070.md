---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q070"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Show that if $A$, $B$, and $C$ are sets, then $\overline{A \cap B \cap C} = \overline{A} \cup \overline{B} \cup \overline{C}$

a) by showing each side is a subset of the other side.

b) using a membership table.

## Hint

Generalize De Morgan: $x \notin A \cap B \cap C$ means at least one of $A$, $B$, $C$ does not contain $x$. For the table, use $2^3 = 8$ rows.

## Solution

a) For an arbitrary $x$:

($\subseteq$) If $x \in \overline{A \cap B \cap C}$, then $x \notin A \cap B \cap C$, so $x$ is missing from at least one of $A$, $B$, $C$: $x \in \overline{A}$ or $x \in \overline{B}$ or $x \in \overline{C}$, i.e. $x \in \overline{A} \cup \overline{B} \cup \overline{C}$.

($\supseteq$) If $x \in \overline{A} \cup \overline{B} \cup \overline{C}$, then $x \notin A$ for some one of them, hence $x \notin A \cap B \cap C$, i.e. $x \in \overline{A \cap B \cap C}$.

Hence the two sets are equal.

b) Membership table (1 = belongs, 0 = does not belong):

| $A$ | $B$ | $C$ | $A \cap B \cap C$ | $\overline{A \cap B \cap C}$ | $\overline{A}$ | $\overline{B}$ | $\overline{C}$ | $\overline{A} \cup \overline{B} \cup \overline{C}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |
| 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |

The fifth and ninth columns agree in every row, so the sets are equal.
