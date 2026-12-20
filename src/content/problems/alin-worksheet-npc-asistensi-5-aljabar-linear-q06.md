---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The next slide prints FALSE together with the independent subset {1, x, x^6}, which matches the rank computation."
---

## Problem

Dimensi dari Span ({1, x, 2x, $x^6$}) adalah 4.

## Hint

Two of the four vectors are multiples of each other. Remove the redundancy, then count the remaining polynomials with distinct degrees.

## Solution

False. Since $2x = 2 \cdot x$,

$$\operatorname{Span}(\{1, x, 2x, x^6\}) = \operatorname{Span}(\{1, x, x^6\}).$$

The three polynomials $1$, $x$, $x^6$ are nonzero and have pairwise distinct degrees, so they are linearly independent: if $a + bx + cx^6 = 0$ as a polynomial, then $a = b = c = 0$.

Hence the dimension of that span is $3$, not $4$, and the statement is false.
