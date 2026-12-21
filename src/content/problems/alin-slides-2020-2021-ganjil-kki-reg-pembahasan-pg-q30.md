---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q30"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 30
question_label: "30"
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
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\lambda_{1}$ and $\lambda_{2}$ are two different eigen values of $A$, then the vectors $\mathbf{u}$ and $\mathbf{v}$ corresponding to each eigen values are linearly independent eigen vectors.

## Hint

Suppose $c_{1}\mathbf{u} + c_{2}\mathbf{v} = 0$ and apply $A$ to it, comparing with the multiple of the same equation.

## Solution

Let $\mathbf{u} \neq 0$ with $A\mathbf{u} = \lambda_{1}\mathbf{u}$ and $\mathbf{v} \neq 0$ with $A\mathbf{v} = \lambda_{2}\mathbf{v}$, and suppose $c_{1}\mathbf{u} + c_{2}\mathbf{v} = 0$. Applying $A$ gives $c_{1}\lambda_{1}\mathbf{u} + c_{2}\lambda_{2}\mathbf{v} = 0$. Subtracting $\lambda_{2}$ times the first equation:

$$c_{1}(\lambda_{1} - \lambda_{2})\mathbf{u} = 0.$$

Since $\lambda_{1} \neq \lambda_{2}$ and $\mathbf{u} \neq 0$, we get $c_{1} = 0$, and then $c_{2} = 0$. So the eigenvectors are linearly independent. The statement is **True**.

## Rubric Notes

Moodle review: Question 30, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
