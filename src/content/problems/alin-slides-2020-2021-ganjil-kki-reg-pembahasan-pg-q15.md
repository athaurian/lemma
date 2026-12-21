---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q15"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 15
question_label: "15"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'If the column vectors of $A$ is linearly independent, then $A^{T}A$ is invertible'
  - key: "b"
    text: 'If the row vectors of $A$ is linearly independent, then the least square solution has only one solution'
  - key: "c"
    text: 'If $Ax = b$ is consistent, then the least square solution equals the solution of $Ax = b$.'
  - key: "d"
    text: 'Normal equation is always consistent'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given $Ax = \mathbf{b}$, the INCORRECT statement about least square solution is ...

a. If the column vectors of $A$ is linearly independent, then $A^{T}A$ is invertible

b. If the row vectors of $A$ is linearly independent, then the least square solution has only one solution

c. If $Ax = \mathbf{b}$ is consistent, then the least square solution equals the solution of $Ax = \mathbf{b}$.

d. Normal equation is always consistent

## Hint

Uniqueness of the least-squares solution comes from independent columns of $A$, not rows.

## Solution

- a. is correct: independent columns of $A$ imply $\operatorname{Null}(A^{T}A) = \operatorname{Null}(A) = \{0\}$, so $A^{T}A$ is invertible.
- b. is incorrect: independent rows do not make $A^{T}A$ invertible (for example $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$), and then the least-squares solution is not unique.
- c. is correct: if $A\mathbf{x} = \mathbf{b}$ has a solution, it minimizes the residual $0$.
- d. is correct: the normal equation $A^{T}A\mathbf{x} = A^{T}\mathbf{b}$ always has a solution, since $A^{T}\mathbf{b} \in \operatorname{Coll}(A^{T}) = \operatorname{Coll}(A^{T}A)$.

The answer is **b**.

## Rubric Notes

Moodle review: Question 15, Correct, Mark 1.00 out of 1.00. Accepted answer: option b, highlighted. The discussion crosses out 'row' and writes 'column'.
