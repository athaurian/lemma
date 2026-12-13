---
id: dm1-notes-rosen-discrete-math-8e-c0144-q055
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 4
question_label: '4'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q055.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q054
---

## Problem

4. Let $A = \{a, b, c, d, e\}$ and $B = \{a, b, c, d, e, f, g, h\}$. Find

a) $A \cup B$. $\quad$ b) $A \cap B$. $\quad$ c) $A - B$. $\quad$ d) $B - A$.

## Hint

Here $A \subseteq B$, so the union and intersection collapse to the larger and smaller set respectively, and one difference is empty.

## Solution

Since $A \subseteq B$:

a) $A \cup B = \{a, b, c, d, e, f, g, h\} = \boxed{B}$.

b) $A \cap B = \{a, b, c, d, e\} = \boxed{A}$.

c) $A - B = \boxed{\emptyset}$.

d) $B - A = \boxed{\{f, g, h\}}$.
