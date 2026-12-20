---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q20"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 20
question_label: "20"
points: 1
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'False'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible. The answer True was marked incorrect, so the key for this true-false item is False."
---

## Problem

Given inconsistent SLE $Ax = b$, the least square solution can always be calculated using $x = (A^{T}A)^{-1}(A^{T}b)$.

## Hint

The formula needs $A^{T}A$ to be invertible. Check what that requires of $A$.

## Solution

The statement is false. The formula $x = (A^{T}A)^{-1}A^{T}b$ applies only when $A^{T}A$ is invertible, which happens exactly when the columns of $A$ are linearly independent. For example

$$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$

has dependent columns, $A^{T}A$ is singular, and the normal equation has infinitely many least squares solutions. The normal equation $A^{T}Ax = A^{T}b$ always has a least squares solution, but it need not be unique and it cannot always be written with $(A^{T}A)^{-1}$.

## Rubric Notes

Moodle review: Question 20, Incorrect, Mark 0.00 out of 1.00. The selected answer True was marked wrong, so the key is False. The discussion annotation notes the condition that the columns of $A$ are linearly independent.

