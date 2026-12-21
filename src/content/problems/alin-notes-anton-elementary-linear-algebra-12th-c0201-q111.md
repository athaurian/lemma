---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 111
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 223)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the set equipped with the given operations is a vector space. For those that are not vector spaces identify the vector space axioms that fail.

The set of all triples of real numbers with the standard vector addition but with scalar multiplication defined by
$$k(x, y, z) = (k^2x, k^2y, k^2z).$$

## Hint

Compare $(k + m)\mathbf{u}$ with $k\mathbf{u} + m\mathbf{u}$.

## Solution

It is not a vector space. Axiom 8 fails:
$$(k + m)\mathbf{u} = ((k + m)^2u_1, (k + m)^2u_2, (k + m)^2u_3)$$
whereas
$$k\mathbf{u} + m\mathbf{u} = ((k^2 + m^2)u_1, (k^2 + m^2)u_2, (k^2 + m^2)u_3).$$
These differ by $2km\,\mathbf{u}$, which is nonzero for $k, m \neq 0$ and $\mathbf{u} \neq \mathbf{0}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): Not a vector space; Axiom 8 fails.
