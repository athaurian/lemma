---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q105"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 54
question_label: "54"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q105.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

54. Let $A_i = \{\ldots, -2, -1, 0, 1, \ldots, i\}$. Find

a) $\bigcup_{i=1}^{n} A_i$. $\quad$ b) $\bigcap_{i=1}^{n} A_i$.

## Hint

These sets are again nested, $A_1 \subseteq A_2 \subseteq \cdots$, and each $A_i$ is infinite on the left. Identify $A_1$ explicitly.

## Solution

These sets are nested: $A_1 \subseteq A_2 \subseteq \cdots \subseteq A_n$, where $A_i = \{\ldots, -2, -1, 0, 1, \ldots, i\}$ is the set of all integers not exceeding $i$.

a) $\bigcup_{i=1}^{n} A_i = A_n = \boxed{\{\ldots, -2, -1, 0, 1, \ldots, n\}}$.

b) $\bigcap_{i=1}^{n} A_i = A_1 = \boxed{\{\ldots, -2, -1, 0, 1\}}$.
