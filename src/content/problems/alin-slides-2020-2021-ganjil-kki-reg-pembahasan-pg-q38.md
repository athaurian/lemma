---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q38"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 38
question_label: "38"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'For a real number $k$, $A + kI$ is also diagonalizable'
  - key: "b"
    text: 'If $A$ is invertible, then so are $A^{-1}$ and $A^{T}$'
  - key: "c"
    text: '$A$ has $n$ different eigen values'
  - key: "d"
    text: 'Eigen vectors of $A$ forms basis of $R^{n}$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Moodle marked the selected answer a as incorrect and highlighted b, but a and b are true for every diagonalizable matrix. Option c is the one that is not always correct, for example A = I."
---

## Problem

If $A$ is a diagonalizable square matrix, then these statements are always CORRECT, **except**...

a. For a real number $k$, $A + kI$ is also diagonalizable

b. If $A$ is invertible, then so are $A^{-1}$ and $A^{T}$

c. $A$ has $n$ different eigen values

d. Eigen vectors of $A$ forms basis of $R^{n}$

## Hint

Diagonalizable means there are $n$ linearly independent eigenvectors, not that the eigenvalues are distinct.

## Solution

- a. is correct: $A$ and $A + kI$ share the same eigenvectors, so $A + kI$ is diagonalizable too.
- b. is correct: $\det(A^{-1}) = 1/\det(A)$ and $\det(A^{T}) = \det(A)$ are nonzero when $A$ is invertible.
- d. is correct: diagonalizability means $R^{n}$ has a basis of eigenvectors of $A$.
- c. is not always correct: $A = I$ is diagonalizable but its only eigenvalue is 1, with multiplicity $n$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 38, Incorrect, Mark 0.00 out of 1.00. The selected answer a is crossed out and b is highlighted, but both are true statements.
