---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 0
question_label: "T3"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 124)"
rubric_files: []
has_diagram: false
---

## Problem

T3. Use the method of Example 5 to balance the chemical equation
$$\mathrm{Fe_2O_3} + \mathrm{Al} \to \mathrm{Al_2O_3} + \mathrm{Fe}$$
(Fe = iron, Al = aluminum, O = oxygen).

## Hint

Introduce one unknown coefficient per molecule and equate the counts of Fe, O and Al on the two sides.

## Solution

Write
$$x_1\,\mathrm{Fe_2O_3} + x_2\,\mathrm{Al} \to x_3\,\mathrm{Al_2O_3} + x_4\,\mathrm{Fe}.$$
Counting atoms:
$$\begin{aligned} \text{Fe: } & 2x_1 = x_4 \\ \text{O: } & 3x_1 = 3x_3 \\ \text{Al: } & x_2 = 2x_3 \end{aligned}$$
With $x_1 = t$: $x_3 = t$, $x_4 = 2t$, $x_2 = 2t$. The smallest positive integer solution is $t = 1$:
$$\mathrm{Fe_2O_3} + 2\,\mathrm{Al} \to \mathrm{Al_2O_3} + 2\,\mathrm{Fe}.$$
