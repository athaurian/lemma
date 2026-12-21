---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 115
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the set equipped with the given operations is a vector space. For those that are not vector spaces identify the vector space axioms that fail.

The set of all pairs of real numbers of the form $(1, x)$ with the operations
$$(1, y) + (1, y') = (1, y + y') \qquad \text{and} \qquad k(1, y) = (1, ky).$$

## Hint

Check the axioms one by one. The zero vector is not $(0, 0)$ but the element that behaves like it under this addition.

## Solution

It is a vector space. The zero vector is $(1, 0)$, since $(1, y) + (1, 0) = (1, y)$. The negative of $(1, y)$ is $(1, -y)$. Addition is commutative and associative because addition of the second coordinates is. The distributive and identity axioms read as follows:
$$k((1, y) + (1, y')) = (1, k(y + y')) = k(1, y) + k(1, y'),$$
$$(k + m)(1, y) = (1, (k + m)y) = k(1, y) + m(1, y),$$
$$k(m(1, y)) = k(1, my) = (1, kmy) = (km)(1, y),$$
$$1(1, y) = (1, y),$$
and closure holds because the sums and scalar multiples have the form $(1, \cdot)$.

## Rubric Notes

No official answer is printed for this exercise in the answer section consulted.
