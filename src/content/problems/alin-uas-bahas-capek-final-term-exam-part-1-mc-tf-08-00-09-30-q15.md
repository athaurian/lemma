---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q15"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 15
question_label: "15"
points: 1
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'If the column vectors of $A$ is linearly independent, then $A^{T}A$ is invertible'
  - key: 'b'
    text: 'If the row vectors of $A$ is linearly independent, then the least square solution has only one solution'
  - key: 'c'
    text: 'If $Ax = b$ is consistent, then the least square solution equals the solution of $Ax = b$.'
  - key: 'd'
    text: 'Normal equation is always consistent'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 6)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The word row in option b is underlined in the source and annotated column, since the uniqueness condition uses the columns."
---

## Problem

Given $Ax = b$, the INCORRECT statement about least square solution is ...

a. If the column vectors of $A$ is linearly independent, then $A^{T}A$ is invertible

b. If the row vectors of $A$ is linearly independent, then the least square solution has only one solution

c. If $Ax = b$ is consistent, then the least square solution equals the solution of $Ax = b$.

d. Normal equation is always consistent

## Hint

The normal equation is $A^{T}Ax = A^{T}b$. A unique least squares solution depends on the columns of $A$, not on its rows.

## Solution

- a. Correct: independent columns make $A^{T}A$ invertible.
- b. Incorrect: uniqueness of the least squares solution is equivalent to the columns of $A$ being independent (so that $A^{T}A$ is invertible), not the rows. For example $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ has independent rows but dependent columns (three columns in $R^{2}$), so $A^{T}A$ is a singular $3 \times 3$ matrix and the normal equation has infinitely many solutions.
- c. Correct: when $Ax = b$ is consistent, its solutions are exactly the minimizers of $|Ax - b|$.
- d. Correct: $A^{T}b$ always lies in the column space of $A^{T}A$, so the normal equation always has a solution.

## Rubric Notes

Moodle review: Question 15, Correct, Mark 1.00 out of 1.00. Accepted answer: the statement about the row vectors of $A$ (option b).

