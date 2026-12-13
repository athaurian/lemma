---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q104"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 53
question_label: "53"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q104.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

53. Let $A_i = \{1, 2, 3, \ldots, i\}$ for $i = 1, 2, 3, \ldots$. Find

a) $\bigcup_{i=1}^{n} A_i$. $\quad$ b) $\bigcap_{i=1}^{n} A_i$.

## Hint

The sets are nested: $A_1 \subseteq A_2 \subseteq A_3 \subseteq \cdots$. For a nested family the union is the largest set and the intersection is the smallest.

## Solution

Since $A_1 \subseteq A_2 \subseteq \cdots \subseteq A_n$:

a) $\bigcup_{i=1}^{n} A_i = A_n = \boxed{\{1, 2, \ldots, n\}}$.

b) $\bigcap_{i=1}^{n} A_i = A_1 = \boxed{\{1\}}$.
