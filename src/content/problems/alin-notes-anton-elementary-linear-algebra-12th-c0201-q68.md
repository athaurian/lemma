---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 68
question_label: "38"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

It is a theorem of solid geometry that the volume of a tetrahedron is $\tfrac{1}{3}(\text{area of base}) \cdot (\text{height})$. Use this result to prove that the volume of a tetrahedron whose sides are the vectors $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ is $\tfrac{1}{6}|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|$.

## Hint

Take the base to be the parallelogram twisted into a triangle spanned by $\mathbf{b}$ and $\mathbf{c}$, and compute the height as the projection of $\mathbf{a}$ onto the normal $\mathbf{b} \times \mathbf{c}$.

## Solution

Take the base to be the triangle spanned by $\mathbf{b}$ and $\mathbf{c}$, whose area is $\tfrac{1}{2}\|\mathbf{b} \times \mathbf{c}\|$. The normal to the base is $\mathbf{n} = \mathbf{b} \times \mathbf{c}$, and the height is the absolute value of the scalar projection of $\mathbf{a}$ onto $\mathbf{n}$:
$$h = \frac{|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|}{\|\mathbf{b} \times \mathbf{c}\|}.$$
Therefore
$$V = \frac{1}{3} \cdot \frac{1}{2}\|\mathbf{b} \times \mathbf{c}\| \cdot \frac{|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|}{\|\mathbf{b} \times \mathbf{c}\|} = \frac{1}{6}|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|.$$
