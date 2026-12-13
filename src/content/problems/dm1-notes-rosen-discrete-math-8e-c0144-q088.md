---
id: dm1-notes-rosen-discrete-math-8e-c0144-q088
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 37
question_label: '37'
points: null
language: en
topics:
- sets
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q087
---

## Problem

37. Prove or disprove that for all sets $A$, $B$, and $C$, we have

a) $A \times (B - C) = (A \times B) - (A \times C)$.

b) $\overline{A} \times \overline{(B \cup C)} = \overline{A \times (B \cup C)}$.

## Hint

For (a) use $B - C = B \cap \overline{C}$ and the previous exercise. For (b) try a small concrete example: complements of products are much larger than products of complements.

## Solution

a) True. $(x, y) \in A \times (B - C) \iff x \in A \text{ and } y \in B \text{ and } y \notin C$. On the other side, $(x, y) \in (A \times B) - (A \times C) \iff (x \in A \text{ and } y \in B) \text{ and } \text{not}(x \in A \text{ and } y \in C) \iff x \in A \text{ and } y \in B \text{ and } (x \notin A \text{ or } y \notin C)$, which (given $x \in A$) is $x \in A \text{ and } y \in B \text{ and } y \notin C$. Hence equality.

b) False. Take $A = \{1\}$, $B = \{2\}$, $C = \{3\}$ and $U = \{1, 2, 3\}$. Then $\overline{A} = \{2, 3\}$ and $\overline{B \cup C} = \{1\}$, so the left side is $\{(2, 1), (3, 1)\}$. The right side is the complement (in $U \times U$, 9 pairs) of $A \times (B \cup C) = \{(1, 2), (1, 3)\}$, which has 7 elements. Since $2 \ne 7$, the sets are not equal.
