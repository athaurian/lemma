---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q097"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 97
question_label: "5.1 Exercise 32"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $a$, $b$, $c$, and $d$ are integers such that $a + b = c + d$, then

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

has integer eigenvalues.

## Hint

Use the quadratic formula from Exercise 29 and show that the discriminant $(a - d)^{2} + 4bc$ is a perfect square.

## Solution

By Exercise 29 the eigenvalues are

$$\lambda = \frac{1}{2}\left[(a + d) \pm \sqrt{(a - d)^{2} + 4bc}\right].$$

From $a + b = c + d$ we get $d = a + b - c$, hence

$$a - d = a - (a + b - c) = c - b.$$

Therefore the discriminant is

$$(a - d)^{2} + 4bc = (c - b)^{2} + 4bc = c^{2} - 2bc + b^{2} + 4bc = (b + c)^{2}.$$

It is a perfect square, so

$$\lambda = \frac{1}{2}\left[(a + d) \pm (b + c)\right].$$

Both numerators are even integers:

$$a + d + b + c = (a + b) + (c + d) = 2(a + b),$$

$$a + d - (b + c) = (a + b) + (c + d) - 2(b + c) = 2(a + b) - 2(b + c).$$

Hence both eigenvalues are integers.
