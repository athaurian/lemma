---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 29
question_label: "7.5 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that
$$A = \frac{1}{\sqrt{2}}\begin{bmatrix} e^{i\theta} & e^{-i\theta} \\ i e^{i\theta} & -i e^{-i\theta} \end{bmatrix}$$
is unitary for all real values of $\theta$. [Note: See Formula (17) in Appendix B for the definition of $e^{i\theta}$.]

## Hint

Use $|e^{i\theta}| = 1$ and show the rows (or columns) of $A$ are orthonormal.

## Solution

Since $e^{i\theta}$ has modulus $1$ for real $\theta$, the first row has norm
$$\frac{1}{2}\left(|e^{i\theta}|^{2} + |e^{-i\theta}|^{2}\right) = \frac{1}{2}(1+1) = 1,$$
and the second row has norm $\frac{1}{2}(|ie^{i\theta}|^{2} + |-ie^{-i\theta}|^{2}) = 1$. The inner product of the two rows is
$$\frac{1}{2}\left[e^{i\theta}\overline{ie^{i\theta}} + e^{-i\theta}\overline{-ie^{-i\theta}}\right] = \frac{1}{2}\left[e^{i\theta}(-ie^{-i\theta}) + e^{-i\theta}(ie^{i\theta})\right] = \frac{1}{2}(-i + i) = 0.$$
The rows are orthonormal, so $A$ is unitary (Theorem 7.5.3(e)).
