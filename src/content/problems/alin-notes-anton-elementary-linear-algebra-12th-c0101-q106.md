---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, write a balanced equation for the given chemical reaction.

$$\mathrm{CO_2} + \mathrm{H_2O} \to \mathrm{C_6H_{12}O_6} + \mathrm{O_2} \qquad \text{[photosynthesis]}$$

## Hint

Introduce one unknown coefficient per molecule and equate the number of C, H and O atoms on the two sides.

## Solution

Write the reaction as
$$x_1\,\mathrm{CO_2} + x_2\,\mathrm{H_2O} \to x_3\,\mathrm{C_6H_{12}O_6} + x_4\,\mathrm{O_2}.$$
Counting atoms:
$$\begin{aligned} \text{C: } & x_1 = 6x_3 \\ \text{H: } & 2x_2 = 12x_3 \\ \text{O: } & 2x_1 + x_2 = 6x_3 + 2x_4 \end{aligned}$$
With $x_3 = t$: $x_1 = 6t$, $x_2 = 6t$, and $2x_4 = 12t + 6t - 6t = 12t$, so $x_4 = 6t$. With $t = 1$:
$$6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \to \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}.$$
