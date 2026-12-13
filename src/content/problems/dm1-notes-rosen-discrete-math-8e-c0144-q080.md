---
id: dm1-notes-rosen-discrete-math-8e-c0144-q080
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 29
question_label: '29'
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
- dm1-notes-rosen-discrete-math-8e-c0144-q079
---

## Problem

29. Draw the Venn diagrams for each of these combinations of the sets $A$, $B$, and $C$.

a) $A \cap (B - C) \quad$ b) $(A \cap B) \cup (A \cap C) \quad$ c) $(A \cap \overline{B}) \cup (A \cap \overline{C})$

## Hint

Shade on three overlapping circles, working from the innermost parentheses outward. Note that in (b) you can factor: $(A \cap B) \cup (A \cap C) = A \cap (B \cup C)$.

## Solution

Draw three mutually overlapping circles $A$, $B$, $C$ inside a rectangle $U$.

a) $B - C$ is the part of $B$ outside $C$; intersecting with $A$ shades the part of $B$ that lies inside $A$ but outside $C$.

b) Shade $A \cap B$ and $A \cap C$: equivalently $A \cap (B \cup C)$, the part of $A$ covered by $B$ or $C$.

c) Shade $A \cap \overline{B}$ (the part of $A$ outside $B$) and $A \cap \overline{C}$ (the part of $A$ outside $C$); their union is the part of $A$ that is outside $B$ or outside $C$, i.e. $A \cap \overline{B \cap C}$, all of $A$ except the region inside $A \cap B \cap C$.
