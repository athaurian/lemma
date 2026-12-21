---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q103.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, write a balanced equation for the given chemical reaction.

$$\mathrm{C_3H_8} + \mathrm{O_2} \to \mathrm{CO_2} + \mathrm{H_2O} \qquad \text{[propane combustion]}$$

## Hint

Introduce one unknown coefficient per molecule and equate the number of atoms of each element on the two sides.

## Solution

Write the reaction as
$$x_1\,\mathrm{C_3H_8} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{CO_2} + x_4\,\mathrm{H_2O}.$$
Counting atoms:
$$\begin{aligned} \text{C: } & 3x_1 = x_3 \\ \text{H: } & 8x_1 = 2x_4 \\ \text{O: } & 2x_2 = 2x_3 + x_4 \end{aligned}$$
With $x_1 = t$ we get $x_3 = 3t$, $x_4 = 4t$ and $2x_2 = 6t + 4t$, so $x_2 = 5t$. The smallest positive integer solution is $t = 1$:
$$\mathrm{C_3H_8} + 5\,\mathrm{O_2} \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}.$$
