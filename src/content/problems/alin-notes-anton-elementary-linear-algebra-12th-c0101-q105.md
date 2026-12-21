---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q105.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, write a balanced equation for the given chemical reaction.

$$\mathrm{CH_3COF} + \mathrm{H_2O} \to \mathrm{CH_3COOH} + \mathrm{HF}$$

## Hint

Introduce one unknown coefficient per molecule and equate the number of C, H, O and F atoms on the two sides.

## Solution

Write the reaction as
$$x_1\,\mathrm{CH_3COF} + x_2\,\mathrm{H_2O} \to x_3\,\mathrm{CH_3COOH} + x_4\,\mathrm{HF}.$$
Counting atoms:
$$\begin{aligned} \text{C: } & 2x_1 = 2x_3 \\ \text{H: } & 3x_1 + 2x_2 = 4x_3 + x_4 \\ \text{O: } & x_1 + x_2 = 2x_3 \\ \text{F: } & x_1 = x_4 \end{aligned}$$
From C, $x_3 = x_1$. From F, $x_4 = x_1$. From O, $x_2 = 2x_1 - x_1 = x_1$, and H checks: $3x_1 + 2x_1 = 4x_1 + x_1$. With $x_1 = 1$:
$$\mathrm{CH_3COF} + \mathrm{H_2O} \to \mathrm{CH_3COOH} + \mathrm{HF}.$$
