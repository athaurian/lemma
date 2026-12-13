---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q118"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 67
question_label: "67"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q118.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

67. Let $A$ and $B$ be the multisets $\{3 \cdot a, 2 \cdot b, 1 \cdot c\}$ and $\{2 \cdot a, 3 \cdot b, 4 \cdot d\}$, respectively. Find

a) $A \cup B$. $\quad$ b) $A \cap B$. $\quad$ c) $A - B$. $\quad$ d) $B - A$. $\quad$ e) $A + B$.

## Hint

For multisets: the union takes the maximum multiplicity, the intersection the minimum, $A - B$ the (nonnegative) difference, and $A + B$ the sum.

## Solution

Use the multiset operations: union = maximum multiplicity, intersection = minimum, difference = difference of multiplicities (truncated at 0), sum = addition of multiplicities.

Multiplicities of $a, b, c, d$: $A$ has $(3, 2, 1, 0)$, $B$ has $(2, 3, 0, 4)$.

a) $A \cup B = \boxed{\{3 \cdot a, 3 \cdot b, 1 \cdot c, 4 \cdot d\}}$ (componentwise max: $3, 3, 1, 4$).

b) $A \cap B = \boxed{\{2 \cdot a, 2 \cdot b\}}$ (componentwise min: $2, 2, 0, 0$).

c) $A - B = \boxed{\{1 \cdot a, 1 \cdot c\}}$ (max of difference: $1, 0, 1, 0$).

d) $B - A = \boxed{\{1 \cdot b, 4 \cdot d\}}$ (max of difference: $0, 1, 0, 4$).

e) $A + B = \boxed{\{5 \cdot a, 5 \cdot b, 1 \cdot c, 4 \cdot d\}}$ (sum: $5, 5, 1, 4$).
