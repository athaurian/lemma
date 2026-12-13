---
id: dm1-notes-rosen-discrete-math-8e-c0144-q081
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 30
question_label: '30'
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
- dm1-notes-rosen-discrete-math-8e-c0144-q080
- dm1-notes-rosen-discrete-math-8e-c0144-q079
---

## Problem

30. Draw the Venn diagrams for each of these combinations of the sets $A$, $B$, $C$, and $D$.

a) $(A \cap B) \cup (C \cap D) \quad$ b) $\overline{A} \cup \overline{B} \cup \overline{C} \cup \overline{D} \quad$ c) $A - (B \cap C \cap D)$

## Hint

With four circles, shade step by step: first the inner intersections, then the outer operations. For (b) use De Morgan to recognize the complement of $A \cap B \cap C \cap D$.

## Solution

Draw four mutually overlapping circles $A$, $B$, $C$, $D$ inside a rectangle $U$.

a) Shade the lens $A \cap B$ and the lens $C \cap D$: the shaded region is the union of the two pairwise overlaps.

b) By De Morgan, $\overline{A} \cup \overline{B} \cup \overline{C} \cup \overline{D} = \overline{A \cap B \cap C \cap D}$: shade everything in the rectangle except the common intersection of all four circles.

c) $B \cap C \cap D$ is the common region of the three circles $B$, $C$, $D$; the shaded region is the part of $A$ outside that region, i.e. all of $A$ except the piece where $A$, $B$, $C$, and $D$ all meet.
