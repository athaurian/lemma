---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q49"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 49
question_label: "49"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $T$ is a reflection over $y = x$, then the eigen vector corresponding to eigen value $-1$ are all non zero vectors in $y = x$ line.

## Hint

A reflection fixes the mirror line and reverses the perpendicular direction.

## Solution

The statement is **False**. Reflection over $y = x$ maps $(x, y) \mapsto (y, x)$. The eigenvalue $1$ corresponds to the mirror line $y = x$, since those vectors are fixed. The eigenvalue $-1$ corresponds to the perpendicular line $y = -x$, since $(x, -x) \mapsto (-x, x) = -(x, -x)$.

The matrix is $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, with eigenvalues $1$ and $-1$.

## Rubric Notes

Moodle review: Question 49, Correct, Mark 1.00 out of 1.00. Accepted answer: False. The discussion lists $\lambda = -1$ with eigenvectors $t\begin{pmatrix} -1 \\ 1 \end{pmatrix}$ and $\lambda = 1$ with $t\begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $t \neq 0$.
