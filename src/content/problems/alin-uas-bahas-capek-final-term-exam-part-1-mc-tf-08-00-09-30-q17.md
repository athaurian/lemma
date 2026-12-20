---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q17"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 17
question_label: "17"
points: 1
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A^{-1}$ orthogonal'
  - key: 'b'
    text: '$A^{T}$ orthogonal'
  - key: 'c'
    text: '$\det(2A) = 2^{n}\det(A)$'
  - key: 'd'
    text: '$\operatorname{Null}(A) = R^{n}$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 7)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

This is NOT a property of orthogonal matrix $A_{n \times n}$ ...

a. $A^{-1}$ orthogonal

b. $A^{T}$ orthogonal

c. $\det(2A) = 2^{n}\det(A)$

d. $\operatorname{Null}(A) = R^{n}$

## Hint

An orthogonal matrix has orthonormal rows and columns, and it is invertible.

## Solution

An orthogonal matrix satisfies $A^{T}A = I$, so it is invertible with $A^{-1} = A^{T}$.

- a. $A^{-1} = A^{T}$ is orthogonal.
- b. $A^{T}$ is orthogonal since $(A^{T})^{T}A^{T} = AA^{T} = I$.
- c. For any $n \times n$ matrix, $\det(2A) = 2^{n}\det(A)$.
- d. This fails: invertibility gives $\operatorname{Null}(A) = \{0\}$, not $R^{n}$.

## Rubric Notes

Moodle review: Question 17, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Null}(A) = R^{n}$.

