---
id: dm1-notes-rosen-discrete-math-8e-c0144-q034
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 34
question_label: '34'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q034.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q078
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q078
---

## Problem

34. Let $A = \{a, b, c\}$, $B = \{x, y\}$, and $C = \{0, 1\}$. Find

a) $A \times B \times C$. $\quad$ b) $C \times B \times A$. $\quad$ c) $C \times A \times B$. $\quad$ d) $B \times B \times B$.

## Hint

List the triples in the coordinate order given: for $A \times B \times C$ the first coordinate runs through $A$, the second through $B$, the third through $C$. Each product has $|A| \cdot |B| \cdot |C|$ (or $|B|^3$) elements.

## Solution

a) $A \times B \times C = \boxed{\{(a, x, 0), (a, x, 1), (a, y, 0), (a, y, 1), (b, x, 0), (b, x, 1), (b, y, 0), (b, y, 1), (c, x, 0), (c, x, 1), (c, y, 0), (c, y, 1)\}}$.

b) $C \times B \times A = \boxed{\{(0, x, a), (0, x, b), (0, x, c), (0, y, a), (0, y, b), (0, y, c), (1, x, a), (1, x, b), (1, x, c), (1, y, a), (1, y, b), (1, y, c)\}}$.

c) $C \times A \times B = \boxed{\{(0, a, x), (0, a, y), (0, b, x), (0, b, y), (0, c, x), (0, c, y), (1, a, x), (1, a, y), (1, b, x), (1, b, y), (1, c, x), (1, c, y)\}}$.

d) $B \times B \times B = \boxed{\{(x, x, x), (x, x, y), (x, y, x), (x, y, y), (y, x, x), (y, x, y), (y, y, x), (y, y, y)\}}$.
