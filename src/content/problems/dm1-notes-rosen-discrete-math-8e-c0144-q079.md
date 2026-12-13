---
id: dm1-notes-rosen-discrete-math-8e-c0144-q079
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 28
question_label: '28'
points: null
language: en
topics:
- sets
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q081
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q081
- dm1-notes-rosen-discrete-math-8e-c0144-q080
---

## Problem

28. Draw the Venn diagrams for each of these combinations of the sets $A$, $B$, and $C$.

a) $A \cap (B \cup C) \quad$ b) $\overline{A} \cap \overline{B} \cap \overline{C} \quad$ c) $(A - B) \cup (A - C) \cup (B - C)$

## Hint

Shade on three overlapping circles. For (b) use De Morgan: $\overline{A} \cap \overline{B} \cap \overline{C} = \overline{A \cup B \cup C}$. For (c) shade each difference and take the union of the shaded regions.

## Solution

Draw three mutually overlapping circles $A$, $B$, $C$ inside a rectangle $U$.

a) First shade $B \cup C$ (the part in $B$ or in $C$), then keep only the part inside $A$: the shaded region is $A$ intersected with $B \cup C$, i.e. the part of circle $A$ covered by $B$ or $C$.

b) By De Morgan, $\overline{A} \cap \overline{B} \cap \overline{C} = \overline{A \cup B \cup C}$: shade everything in the rectangle outside all three circles.

c) Shade each of $A - B$, $A - C$ and $B - C$ and take their union: an element is shaded iff it lies in $A$ but not in $B$, or in $A$ but not in $C$, or in $B$ but not in $C$.
