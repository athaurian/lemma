---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q215"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(f) If $A$ is a square matrix whose minors are all zero, then $\det(A) = 0$.

## Hint

Every cofactor is a signed minor. Expand along any row.

## Solution

Every cofactor has the form $C_{ij} = (-1)^{i+j} M_{ij}$, so if all minors are zero then all cofactors are zero. Expanding along, say, the first row,

$$\det(A) = \sum_{j=1}^{n} a_{1j} C_{1j} = \sum_{j=1}^{n} a_{1j} \cdot 0 = 0.$$

The statement is **True**.
