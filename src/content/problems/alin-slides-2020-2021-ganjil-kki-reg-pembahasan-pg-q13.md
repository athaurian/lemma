---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q13"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 13
question_label: "13"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Column vector of $A$ forms an orthogonal basis'
  - key: "b"
    text: '$\operatorname{Null}(A)$ is orthogonal complement of $\operatorname{Null}(A^{T})$'
  - key: "c"
    text: '$\operatorname{Null}(A) = \{0\}$'
  - key: "d"
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The question is flawed: for a general invertible matrix the columns form a basis but not an orthogonal one, so option a is also not guaranteed. The source key highlights option b, which is definitely wrong since the orthogonal complement of Null(A^T) = {0} is R^n."
---

## Problem

If $A$ is an invertible $n \times n$ matrix, then the INCORRECT statement is...

a. Column vector of $A$ forms an orthogonal basis

b. $\operatorname{Null}(A)$ is orthogonal complement of $\operatorname{Null}(A^{T})$

c. $\operatorname{Null}(A) = \{0\}$

d. $\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$

## Hint

For an invertible matrix both null spaces are trivial and the row space is all of $R^{n}$. Check the orthogonal complement of $\{0\}$.

## Solution

Since $A$ is invertible, $\operatorname{Null}(A) = \{0\}$ (c is true) and $\operatorname{Null}(A^{T}) = \{0\}$.

- b. is false: the orthogonal complement of $\{0\}$ is $R^{n}$, not $\{0\}$.
- d. is true: $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A) = R^{n} = \operatorname{Row}(A)$.
- a. is not guaranteed either, since invertibility only gives that the columns form a basis, not an orthogonal one (for example $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$).

The source key marks **b** as the answer.

## Rubric Notes

Moodle review: Question 13, Incorrect, Mark 0.00 out of 1.00. The selected answer $\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$ is crossed out and option b is highlighted. The discussion writes 'orthonormal = orthogonal basis, length = 1'.
