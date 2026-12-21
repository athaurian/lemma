---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q39"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 39
question_label: "39"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Every eigen value corresponds to a single eigen vector'
  - key: "b"
    text: '$A$ has at least 1 eigen value'
  - key: "c"
    text: 'If $A$ has zero as its eigen value, then $\operatorname{rref}(A)$ has row of zeros'
  - key: "d"
    text: 'Eigen values may be fractions (not integers)'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Option b is only guaranteed over the complex numbers. A real rotation matrix has no real eigenvalue."
---

## Problem

INCORRECT statement about eigen values of $A_{n \times n}$ is ....

a. Every eigen value corresponds to a single eigen vector

b. $A$ has at least 1 eigen value

c. If $A$ has zero as its eigen value, then $\operatorname{rref}(A)$ has row of zeros

d. Eigen values may be fractions (not integers)

## Hint

If $\mathbf{x}$ is an eigenvector, what about $2\mathbf{x}$?

## Solution

- a. is incorrect: an eigenvector $\mathbf{x}$ for $\lambda$ gives infinitely many eigenvectors $c\mathbf{x}$ with $c \neq 0$, and the eigenspace can have dimension larger than 1.
- b. is true over $C$ (the characteristic polynomial has a root there), though not always over $R$.
- c. is true: a zero eigenvalue means $\det(A) = 0$, so $A$ is not of full rank and its reduced row echelon form has a zero row.
- d. is true: eigenvalues can be any real or complex numbers, for example the eigenvalues of $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ are $\pm 1$, and $\begin{pmatrix} 0 & 1/2 \\ 1/2 & 0 \end{pmatrix}$ has $\pm 1/2$.

The answer is **a**.

## Rubric Notes

Moodle review: Question 39, Correct, Mark 1.00 out of 1.00. Accepted answer: option a, with the handwritten note 'inf. many'.
