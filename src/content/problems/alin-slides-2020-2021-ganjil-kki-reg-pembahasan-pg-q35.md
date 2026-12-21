---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q35"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 35
question_label: "35"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ is diagonalizable'
  - key: "b"
    text: '$A$ has inverse'
  - key: "c"
    text: 'Geometric multiplicity of each eigen value equals its algebraic multiplicity'
  - key: "d"
    text: 'Algebraic multiplicity of each eigen values is 1.'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Moodle accepted b as the exception, but with eigenvalues 1, -1, -2 the determinant is 2, so A is invertible. All four options are actually true and the item has no valid exception."
---

## Problem

If matrix $A$ of size $3 \times 3$ has eigen values $1, -1$ dan $-2$, then we can conclude these, **except**...

a. $A$ is diagonalizable

b. $A$ has inverse

c. Geometric multiplicity of each eigen value equals its algebraic multiplicity

d. Algebraic multiplicity of each eigen values is 1.

## Hint

Three distinct eigenvalues fill the whole $3 \times 3$ matrix. Check the determinant against the product of the eigenvalues.

## Solution

A $3 \times 3$ matrix with three distinct eigenvalues $1, -1, -2$:

- a. is diagonalizable, since it has 3 linearly independent eigenvectors.
- b. is invertible: $\det(A) = (1)(-1)(-2) = 2 \neq 0$.
- c. has geometric multiplicity 1 = algebraic multiplicity 1 for each eigenvalue.
- d. has algebraic multiplicity 1 for each eigenvalue.

Every option is true as printed, so the item has no valid exception. The source key marks **b**.

## Rubric Notes

Moodle review: Question 35, Correct, Mark 1.00 out of 1.00. Accepted answer: option b, with a check next to $\operatorname{mg} = \operatorname{ma}$ for c.
