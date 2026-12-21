---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q27"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 27
question_label: "27"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'Algebraic multiplicity of eigen vector 1 is 2'
  - key: "b"
    text: '$E_{2}$ is subspace in $R^{6}$'
  - key: "c"
    text: 'The dimension of eigen space $E_{-5}$ is 1'
  - key: "d"
    text: 'Geometrical multiplicity of eigen value 2 equals its algebraic multiplicity'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Option a is also false as printed: the algebraic multiplicity of 1 is 1, not 2, and the source annotates 'vector' as 'value'. Option d is not guaranteed either, since geometric multiplicity only satisfies $\\le$ algebraic multiplicity. The question has several defects. Option b follows the discussion highlight."
---

## Problem

If $A$ is a matrix with characteristic equation $(\lambda - 1)^{1}(\lambda - 2)^{3}(\lambda + 5) = 0$, then these statements are correct, except...

a. Algebraic multiplicity of eigen vector 1 is 2

b. $E_{2}$ is subspace in $R^{6}$

c. The dimension of eigen space $E_{-5}$ is 1

d. Geometrical multiplicity of eigen value 2 equals its algebraic multiplicity

## Hint

The degree of the characteristic polynomial gives the size of the matrix, and each eigenspace lives inside that space.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 = 5$, so $A$ is $5 \times 5$ and every eigenspace is a subspace of $R^{5}$.

- b. is incorrect: $E_{2} \subseteq R^{5}$, not $R^{6}$.
- a. is also false as printed: the algebraic multiplicity of the eigenvalue 1 is 1, not 2.
- c. is true: the algebraic multiplicity of $-5$ is 1, so the geometric multiplicity is 1.
- d. is not guaranteed: geometric multiplicity is at most algebraic multiplicity, with equality only when the eigenvalue is non-defective.

The answer is **b**.

## Rubric Notes

Moodle review: Question 27, Incorrect, Mark 0.00 out of 1.00. The selected answer a is crossed out and $E_{2}$ is highlighted in the discussion. Handwritten notes: 'dim eigen space' under 'geometrical multiplicity' and 'by pangkat' under 'algebraic multiplicity'.
