---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q40"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 40
question_label: "40"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $AP = PD$ where $D$ is a diagonal matrix, then $P$ also diagonalize $A^{k}$ where $k$ is a positive number.

## Hint

From $AP = PD$ with $P$ invertible you get $A = PDP^{-1}$. Raise both sides to the power $k$.

## Solution

Assume $P$ is invertible. From $AP = PD$ we get $A = PDP^{-1}$, hence

$$A^{k} = (PDP^{-1})^{k} = PD^{k}P^{-1}.$$

Since $D^{k}$ is again diagonal, the same $P$ diagonalizes $A^{k}$. The statement is **True**.

## Rubric Notes

Moodle review: Question 40, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
