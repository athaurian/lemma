---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q20"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 20
question_label: "20"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Given inconsistent SLE $Ax = \mathbf{b}$, the least square solution can always be calculated using $\mathbf{x} = (A^{T}A)^{-1}(A^{T}\mathbf{b})$.

## Hint

The formula needs $A^{T}A$ to be invertible, which fails when the columns of $A$ are linearly dependent.

## Solution

The statement is **False**. The formula $\mathbf{x} = (A^{T}A)^{-1}A^{T}\mathbf{b}$ is valid only when $A^{T}A$ is invertible, equivalently when the columns of $A$ are linearly independent. If they are dependent, the normal equation $A^{T}A\mathbf{x} = A^{T}\mathbf{b}$ is consistent but has infinitely many solutions, so no inverse exists. For example, with $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ and $\mathbf{b} = (1, 2)$ the normal equation reduces to $2x + 2y = 3$, with infinitely many least-squares solutions.

## Rubric Notes

Moodle review: Question 20, Incorrect, Mark 0.00 out of 1.00. The selected answer True is crossed out and False is highlighted. The discussion writes 'syarat: 1. coll vector A linearly independent' (condition: the column vectors of A are linearly independent).
