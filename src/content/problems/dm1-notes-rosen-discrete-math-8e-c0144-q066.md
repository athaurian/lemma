---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q066"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 15
question_label: "15"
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

15. Prove the second De Morgan law in Table 1 by showing that if $A$ and $B$ are sets, then $\overline{A \cup B} = \overline{A} \cap \overline{B}$

a) by showing each side is a subset of the other side.

b) using a membership table.

## Hint

Key step: $x \notin A \cup B$ exactly when $x \notin A$ and $x \notin B$. In the membership table, list every combination of membership of $x$ in $A$ and in $B$ and compare the two columns.

## Solution

a) For an arbitrary element $x$ of the universe:

($\subseteq$) If $x \in \overline{A \cup B}$, then $x \notin A \cup B$, so $x \notin A$ and $x \notin B$, i.e. $x \in \overline{A}$ and $x \in \overline{B}$, hence $x \in \overline{A} \cap \overline{B}$.

($\supseteq$) If $x \in \overline{A} \cap \overline{B}$, then $x \notin A$ and $x \notin B$, so $x$ is in neither, i.e. $x \notin A \cup B$, hence $x \in \overline{A \cup B}$.

Both inclusions hold, so the sets are equal.

b) Membership table (1 = belongs, 0 = does not belong):

| $A$ | $B$ | $A \cup B$ | $\overline{A \cup B}$ | $\overline{A}$ | $\overline{B}$ | $\overline{A} \cap \overline{B}$ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |

The columns for $\overline{A \cup B}$ and $\overline{A} \cap \overline{B}$ are identical in every row, so the sets are equal.
