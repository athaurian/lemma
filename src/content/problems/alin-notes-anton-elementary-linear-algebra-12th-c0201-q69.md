---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 69
question_label: "39"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the result of Exercise 38 to find the volume of the tetrahedron with vertices $P$, $Q$, $R$, $S$.

(a) $P(-1, 2, 0)$, $Q(2, 1, -3)$, $R(1, 1, 1)$, $S(3, -2, 3)$

(b) $P(0, 0, 0)$, $Q(1, 2, -1)$, $R(3, 4, 0)$, $S(-1, -3, 4)$

## Hint

With $\mathbf{a} = \overrightarrow{PQ}$, $\mathbf{b} = \overrightarrow{PR}$, and $\mathbf{c} = \overrightarrow{PS}$, the volume is $\tfrac{1}{6}|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|$.

## Solution

(a) $\mathbf{a} = (3, -1, -3)$, $\mathbf{b} = (2, -1, 1)$, $\mathbf{c} = (4, -4, 3)$. Then $\mathbf{b} \times \mathbf{c} = (-1 \cdot 3 - 1 \cdot (-4),\ 1 \cdot 4 - 2 \cdot 3,\ 2 \cdot (-4) - (-1) \cdot 4) = (1, -2, -4)$, so $\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) = 3 + 2 + 12 = 17$ and $V = \tfrac{17}{6}$.

(b) $\mathbf{a} = (1, 2, -1)$, $\mathbf{b} = (3, 4, 0)$, $\mathbf{c} = (-1, -3, 4)$. Then $\mathbf{b} \times \mathbf{c} = (16, -12, -5)$, so $\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) = 16 - 24 + 5 = -3$ and $V = \tfrac{3}{6} = \tfrac{1}{2}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): a. $\tfrac{17}{6}$ b. $\tfrac{1}{2}$
