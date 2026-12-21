---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 115
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 3 to show that the following set of vectors forms a basis for $\mathbb{R}^2$.
$$\{(2, 1), (3, 0)\}$$

## Hint

Two vectors in $\mathbb{R}^2$ form a basis when they are linearly independent, which the determinant detects.

## Solution

The determinant with the vectors as rows is
$$\begin{vmatrix} 2 & 1 \\ 3 & 0 \end{vmatrix} = 2 \cdot 0 - 3 \cdot 1 = -3 \neq 0,$$
so the two vectors are linearly independent. Since $\mathbb{R}^2$ has dimension 2, two independent vectors form a basis (Theorem 4.5.4).

Alternatively, solve $c_1(2, 1) + c_2(3, 0) = (b_1, b_2)$: the system is consistent for every $\mathbf{b}$ because $c_1 = b_2$ and $2c_1 + 3c_2 = b_1$ gives $c_2 = (b_1 - 2b_2)/3$.
