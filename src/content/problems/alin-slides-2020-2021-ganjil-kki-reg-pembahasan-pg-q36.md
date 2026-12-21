---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q36"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 36
question_label: "36"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'If $A$ is invertible then so is $B^{2}$'
  - key: "b"
    text: '$A^{2}$ is similar to $B^{2}$'
  - key: "c"
    text: '$\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$'
  - key: "d"
    text: '$A$ and $B$ has the same characteristic equation'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The Moodle key accepted c as the exception, but all four statements are true for similar matrices, so the item has no valid exception."
---

## Problem

If $A$ and $B$ are square matrices of size $n \times n$ and $A$ is similar to $B$, then these statements are CORRECT, **except**...

a. If $A$ is invertible then so is $B^{2}$

b. $A^{2}$ is similar to $B^{2}$

c. $\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$

d. $A$ and $B$ has the same characteristic equation

## Hint

Write $B = P^{-1}AP$ and check what happens to powers, traces, and the characteristic polynomial.

## Solution

Similarity $B = P^{-1}AP$ with $P$ invertible gives:

- a. true: $\det(B) = \det(A)$, so $B$ is invertible whenever $A$ is, and then $B^{2}$ is invertible.
- b. true: $B^{2} = P^{-1}A^{2}P$.
- c. true: similar matrices have equal trace, applied to $A^{2}$ and $B^{2}$.
- d. true: $\det(B - tI) = \det(P^{-1}(A - tI)P) = \det(A - tI)$.

All four statements are correct as printed, so the item has no valid exception. The source key marks **c**.

## Rubric Notes

Moodle review: Question 36, Correct, Mark 1.00 out of 1.00. Accepted answer: option c.
