---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q43"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 43
question_label: "43"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ and $B$ are two different matrices of the same size. If eigen values of $A$ equal eigen values of $B$, then $A$ and $B$ has the same eigen spaces.

## Hint

Eigenspaces depend on the full matrix, not only on its spectrum. Compare $A = I$ with a different matrix that has the same eigenvalues.

## Solution

The statement is **False**. Equal eigenvalues do not force equal eigenspaces. For example,

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$

both have the only eigenvalue $1$. But $E_{1}(A) = R^{2}$ while $E_{1}(B) = \operatorname{span}\{(1, 0)\}$.

## Rubric Notes

Moodle review: Question 43, Correct, Mark 1.00 out of 1.00. Accepted answer: False. The discussion writes 'no, bcz the matrix diff'.
