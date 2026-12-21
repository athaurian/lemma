---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Since the standard basis for $R^n$ is so simple, why would one want to represent a linear operator on $R^n$ in another basis?

## Hint

Think about what the matrix of an operator looks like when the basis is chosen from its eigenvectors.

## Solution

The standard basis is simple to write down, but the matrix it produces for an operator says little about what the operator does geometrically. A basis adapted to the operator can make its matrix diagonal (or triangular), which exposes the eigenvalues directly, shows that the operator merely scales each basis direction, and makes powers, determinants, and iterated applications easy to compute. For example, the matrix of a rotation is complicated in the standard basis but becomes a simple block matrix in a basis aligned with the rotation.
