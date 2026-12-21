---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q102.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The figure is kept as a monochrome raster crop of the source page."
---

## Problem

In Exercises 5–8, analyze the given electrical circuits by finding the unknown currents.

![Circuit with three parallel branches containing 5 V, 4 V and 3 V sources and 3 ohm, 4 ohm and 5 ohm resistors](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q102-fig1-fallback.png)

## Hint

The three branches share two common nodes, so assign one node voltage and use Kirchhoff's current law.

## Solution

Let the left common node have voltage $V$ and the right common node $0$. Going from left to right through each branch:
$$\begin{aligned} \text{top: } & -5 + 3I_1 = -V \\ \text{middle: } & 4 - 4I_2 = -V \\ \text{bottom: } & 3 - 5I_3 = -V \end{aligned}$$
Note that $I_1$ is drawn from right to left, while $I_2$ and $I_3$ are drawn from left to right. Thus
$$I_1 = \frac{5 - V}{3},\qquad I_2 = \frac{4 + V}{4},\qquad I_3 = \frac{3 + V}{5}.$$
Kirchhoff's current law at the left node, $I_1 = I_2 + I_3$, gives
$$\frac{5 - V}{3} = \frac{4 + V}{4} + \frac{3 + V}{5}.$$
Multiplying by $60$: $20(5 - V) = 15(4 + V) + 12(3 + V)$, so $100 - 20V = 96 + 27V$ and $V = \frac{4}{47}$. Therefore
$$I_1 = \frac{77}{47}\ \text{A},\qquad I_2 = \frac{48}{47}\ \text{A},\qquad I_3 = \frac{29}{47}\ \text{A}.$$
