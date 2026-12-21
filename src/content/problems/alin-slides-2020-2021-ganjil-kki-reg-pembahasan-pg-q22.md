---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q22"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 22
question_label: "22"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'The set of rows in $A$ forms a basis of $R^{n}$.'
  - key: "b"
    text: 'Equation $Ax = 0$ has infinitely many solutions'
  - key: "c"
    text: 'If $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, then $\operatorname{Range}(f) = R^{n} - \{0\}$.'
  - key: "d"
    text: 'Multiplication of all eigen values of $A$ is zero.'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

If $A$ is a square matrix such that SLE $Ax = \mathbf{b}$ is consistent for all $\mathbf{b} \in R^{n}$, then

a. The set of rows in $A$ forms a basis of $R^{n}$.

b. Equation $Ax = 0$ has infinitely many solutions

c. If $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, then $\operatorname{Range}(f) = R^{n} - \{0\}$.

d. Multiplication of all eigen values of $A$ is zero.

## Hint

Consistency for every right-hand side means the columns of $A$ span $R^{n}$, and $A$ is square.

## Solution

If $Ax = \mathbf{b}$ has a solution for every $\mathbf{b} \in R^{n}$, then $\operatorname{Coll}(A) = R^{n}$, so $\operatorname{rank}(A) = n$ and $A$ is invertible.

- a. is correct: $\operatorname{Row}(A) = R^{n}$ and the $n$ rows are independent, hence they form a basis.
- b. is false: $Ax = 0$ has only the trivial solution.
- c. is false: the range is all of $R^{n}$, including $0$.
- d. is false: the product of the eigenvalues is $\det(A) \neq 0$.

The answer is **a**.

## Rubric Notes

Moodle review: Question 22, Correct, Mark 1.00 out of 1.00. Accepted answer: option a. The discussion writes 'trivial' over 'infinitely many' and crosses out option d.
