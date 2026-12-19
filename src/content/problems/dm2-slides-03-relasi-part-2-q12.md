---
id: "dm2-slides-03-relasi-part-2-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 12
question_label: "Slide 23"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-2-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Suatu himpunan $A = \{1, 2, 3, 4, 5, 6\}$ mempunyai partisi $P = \{\{1, 2, 3\}, \{4\}, \{5, 6\}\}$, maka relasi ekuivalen yang bersesuaian adalah:

## Hint

Two elements are related exactly when they lie in the same block. For each block take all ordered pairs inside it.

## Solution

Take all ordered pairs $(x,y)$ with $x$ and $y$ in the same block:

- $\{1, 2, 3\}$ gives $(1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3)$.
- $\{4\}$ gives $(4,4)$.
- $\{5, 6\}$ gives $(5,5), (5,6), (6,5), (6,6)$.

Therefore

$$R = \{(1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3), (4,4), (5,5), (5,6), (6,5), (6,6)\}.$$

The three distinct classes are $[1] = [2] = [3] = \{1, 2, 3\}$, $[4] = \{4\}$, and $[5] = [6] = \{5, 6\}$.
