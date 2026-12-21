---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q52"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 52
question_label: "52"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $T$ is a one-to-one linear operator in Euclidean space $R^{n}$, then $\operatorname{Range}(T) = R^{n}$

## Hint

Rank-nullity on a square matrix: injective means nullity 0.

## Solution

For a linear operator on $R^{n}$ with matrix $[T]$ of size $n \times n$: one-to-one means $\operatorname{Null}([T]) = \{\mathbf{0}\}$, so $\operatorname{nullity}([T]) = 0$. By rank-nullity,

$$\operatorname{rank}([T]) = n - 0 = n,$$

so the column space of $[T]$ is all of $R^{n}$, that is, $\operatorname{Range}(T) = R^{n}$. The statement is **True**.

## Rubric Notes

Moodle review: Question 52, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
