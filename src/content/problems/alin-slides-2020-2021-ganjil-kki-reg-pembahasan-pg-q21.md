---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q21"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 21
question_label: "21"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\mathbf{u}$ is perpendicular to all vectors in $\operatorname{Row}(A)$ then $A\mathbf{u} = 0$.

## Hint

Each component of $A\mathbf{u}$ is the dot product of $\mathbf{u}$ with a row of $A$.

## Solution

Write $A$ with rows $\mathbf{r}_{1}, \dots, \mathbf{r}_{m}$. Then $A\mathbf{u} = (\mathbf{r}_{1} \cdot \mathbf{u}, \dots, \mathbf{r}_{m} \cdot \mathbf{u})$. Since every row $\mathbf{r}_{i}$ lies in $\operatorname{Row}(A)$ and $\mathbf{u}$ is perpendicular to all vectors there, each $\mathbf{r}_{i} \cdot \mathbf{u} = 0$, so $A\mathbf{u} = 0$. Equivalently, $\mathbf{u} \in \operatorname{Row}(A)^{\perp} = \operatorname{Null}(A)$. The statement is **True**.

## Rubric Notes

Moodle review: Question 21, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
