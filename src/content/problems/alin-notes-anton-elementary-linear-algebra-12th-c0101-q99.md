---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q99.py"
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

![Circuit with a 2 ohm left branch, a 2 ohm middle branch, a 4 ohm right branch, an 8 V source on top and a 6 V source at the bottom](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q99-fig1-fallback.png)

## Hint

Use Kirchhoff's current law at the top junction and Kirchhoff's voltage law around the left and right loops.

## Solution

At the top junction the current $I_3$ enters and $I_1$, $I_2$ leave, so
$$I_3 = I_1 + I_2.$$

Around the left loop (clockwise), the left $2\Omega$ resistor, the middle $2\Omega$ resistor and the bottom $6$ V source give
$$2I_1 - 2I_2 - 6 = 0 \quad\Longrightarrow\quad I_1 - I_2 = 3.$$

Around the right loop (clockwise), the top $8$ V source, the right $4\Omega$ branch (current $I_3$ upward) and the middle branch give
$$-8 + 4I_3 + 2I_2 = 0 \quad\Longrightarrow\quad 2I_3 + I_2 = 4.$$

Substituting $I_3 = I_1 + I_2$ gives $2I_1 + 3I_2 = 4$. Together with $I_1 = 3 + I_2$,
$$6 + 2I_2 + 3I_2 = 4 \quad\Longrightarrow\quad I_2 = -\frac{2}{5} = -0.4\ \text{A}.$$
Then $I_1 = 2.6$ A and $I_3 = 2.2$ A. The negative sign of $I_2$ means its actual direction is opposite to the arrow.
