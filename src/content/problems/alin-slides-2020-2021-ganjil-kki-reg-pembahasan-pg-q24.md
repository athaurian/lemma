---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q24"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 24
question_label: "24"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'If $A$ is a standard matrix of linear transformation $T$, then $T$ is an isomorphism.'
  - key: "b"
    text: '$A$ has eigen values other than $0$.'
  - key: "c"
    text: '$(\operatorname{Coll}(A))^{\perp} = 0$'
  - key: "d"
    text: '$A$ is diagonalizable'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These statements are equivalent to '$A$ has inverse.', except...

a. If $A$ is a standard matrix of linear transformation $T$, then $T$ is an isomorphism.

b. $A$ has eigen values other than 0.

c. $(\operatorname{Coll}(A))^{\perp} = 0$

d. $A$ is diagonalizable

## Hint

Look for a condition that does not force $\det(A) \neq 0$.

## Solution

- a. is equivalent: $T$ is an isomorphism exactly when its standard matrix $A$ is invertible.
- b. is equivalent: $0$ is an eigenvalue of $A$ exactly when $\det(A) = 0$.
- c. is equivalent: $\operatorname{Coll}(A)^{\perp} = \operatorname{Null}(A^{T}) = \{0\}$ means $A^{T}$ has full rank, so $A$ is invertible.
- d. is not equivalent: the zero matrix is diagonalizable but not invertible.

The answer is **d**.

## Rubric Notes

Moodle review: Question 24, Correct, Mark 1.00 out of 1.00. Accepted answer: $A$ is diagonalizable.
