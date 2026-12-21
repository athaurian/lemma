---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q31"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 31
question_label: "31"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $A$ is similar to $B$, then $A$ and $B$ has the same inverse.

## Hint

Similarity means $A = PBP^{-1}$. Ask what happens to the inverse of each side.

## Solution

The statement is **False**. If $A = PBP^{-1}$ and $B$ is invertible, then

$$A^{-1} = (PBP^{-1})^{-1} = PB^{-1}P^{-1},$$

so $A^{-1}$ and $B^{-1}$ are similar, not equal. For example, $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ are similar, but their inverses differ. Similar matrices do have the same determinant, so they are invertible together.

## Rubric Notes

Moodle review: Question 31, Correct, Mark 1.00 out of 1.00. Accepted answer: False.
