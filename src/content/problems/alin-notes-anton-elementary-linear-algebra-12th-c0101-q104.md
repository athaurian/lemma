---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q104.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, write a balanced equation for the given chemical reaction.

$$\mathrm{C_6H_{12}O_6} \to \mathrm{CO_2} + \mathrm{C_2H_5OH} \qquad \text{[fermentation of sugar]}$$

## Hint

Introduce one unknown coefficient per molecule and equate the number of C, H and O atoms on the two sides.

## Solution

Write the reaction as
$$x_1\,\mathrm{C_6H_{12}O_6} \to x_2\,\mathrm{CO_2} + x_3\,\mathrm{C_2H_5OH}.$$
Counting atoms:
$$\begin{aligned} \text{C: } & 6x_1 = x_2 + 2x_3 \\ \text{H: } & 12x_1 = 6x_3 \\ \text{O: } & 6x_1 = 2x_2 + x_3 \end{aligned}$$
From H, $x_3 = 2x_1$. Then C gives $x_2 = 6x_1 - 2x_3 = 2x_1$, and O checks: $2(2x_1) + 2x_1 = 6x_1$. With $x_1 = 1$:
$$\mathrm{C_6H_{12}O_6} \to 2\,\mathrm{CO_2} + 2\,\mathrm{C_2H_5OH}.$$
