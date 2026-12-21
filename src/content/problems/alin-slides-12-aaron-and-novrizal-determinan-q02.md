---
id: "alin-slides-12-aaron-and-novrizal-determinan-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Menghitung Determinan (12, Aaron & Novrizal)"
paper_slug: "alin-slides-12-aaron-and-novrizal-determinan"
question_number: 2
question_label: "C"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-12-aaron-and-novrizal-determinan-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/12_Aaron and Novrizal Determinan.pptx (slide 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The task line 'Hitung determinan matriks berikut secara manual & kalkulator' is printed once on slide 2 and governs the worked examples on slides 2-5."
  - "The slide writes the positive Sarrus sum as (-2+4) and the negative bracket as (10); the arithmetic matches the printed answer -8."
---

## Problem

Hitung determinan matriks berikut secara manual & kalkulator.

$$C = \begin{pmatrix} 0 & 1 & 1 \\ 2 & 5 & -1 \\ 2 & 2 & 0 \end{pmatrix}$$

## Hint

Use Sarrus' rule: repeat the first two columns, add the three downhill products, and subtract the three uphill products.

## Solution

Write the first two columns again to the right of $C$:

$$
\begin{array}{ccccc}
0 & 1 & 1 & 0 & 1 \\
2 & 5 & -1 & 2 & 5 \\
2 & 2 & 0 & 2 & 2
\end{array}
$$

The downhill products are $0\cdot5\cdot0$, $1\cdot(-1)\cdot2$, and $1\cdot2\cdot2$. The uphill products are $1\cdot5\cdot2$, $0\cdot(-1)\cdot2$, and $1\cdot2\cdot0$. Subtracting the uphill sum from the downhill sum:

$$\det C = \bigl(0\cdot5\cdot0 + 1\cdot(-1)\cdot2 + 1\cdot2\cdot2\bigr) - \bigl(1\cdot5\cdot2 + 0\cdot(-1)\cdot2 + 1\cdot2\cdot0\bigr)$$

$$= (0 - 2 + 4) - (10 + 0 + 0) = 2 - 10 = -8.$$

The calculator returns $-8$ as well.
