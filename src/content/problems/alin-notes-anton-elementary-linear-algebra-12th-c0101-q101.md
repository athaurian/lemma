---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q101.py"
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

![Circuit with two 10 V sources, four 20 ohm resistors and labeled currents I1 to I6](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q101-fig1-fallback.png)

## Hint

Use mesh analysis: the circuit has two independent loops, one on the left and one on the right of the middle branch.

## Solution

Let $i_A$ be the clockwise mesh current of the left loop and $i_B$ that of the right loop. The left loop contains the left $10$ V source (driving upward), the top-left $20\Omega$ resistor and the middle $20\Omega$ resistor. The right loop contains the middle resistor, the right $20\Omega$ branch with the second $10$ V source (positive terminal at the bottom), and the bottom $20\Omega$ resistor.

Kirchhoff's voltage law gives
$$\begin{aligned} \text{left: } & 10 - 20i_A - 20(i_A - i_B) = 0 \quad\Longrightarrow\quad 4i_A - 2i_B = 1 \\ \text{right: } & -20(i_B - i_A) - 20i_B + 10 - 20i_B = 0 \quad\Longrightarrow\quad -2i_A + 6i_B = 1 \end{aligned}$$

Solving, $i_A = 0.4$ A and $i_B = 0.3$ A. Converting to the labeled branch currents:

- $I_1$ (left source branch, drawn upward) is the left mesh current: $I_1 = 0.4$ A.
- $I_2$ (middle branch, drawn downward) is $i_A - i_B$: $I_2 = 0.1$ A.
- $I_3$ (right vertical branch, drawn downward) is $i_B$: $I_3 = 0.3$ A.
- $I_4$ and $I_5$ (top wire segments, drawn rightward) carry the right branch current: $I_4 = I_5 = 0.3$ A.
- $I_6$ (bottom wire, drawn leftward) is $i_B$: $I_6 = 0.3$ A.

All currents are positive in the directions drawn. As a check, node voltages with the bottom rail at $0$ V: the top-middle node is at $2$ V and the bottom-right node at $6$ V, and $(10 - 2)/20 = 0.4$, $2/20 = 0.1$, $(2 + 10 - 6)/20 = 0.3$, $6/20 = 0.3$ reproduce the same values.
