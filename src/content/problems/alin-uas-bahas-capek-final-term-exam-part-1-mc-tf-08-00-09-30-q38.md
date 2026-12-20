---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q38"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 38
question_label: "38"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'For a real number $k$, $A + kI$ is also diagonalizable'
  - key: 'b'
    text: 'If $A$ is invertible, then so are $A^{-1}$ and $A^{T}$'
  - key: 'c'
    text: '$A$ has $n$ different eigen values'
  - key: 'd'
    text: 'Eigen vectors of $A$ forms basis of $R^{n}$'
correct_choice: 'c'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 13)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible: the selected answer a is marked incorrect, and the discussion annotation highlights b."
---

## Problem

If $A$ is a diagonalizable square matrix, then these statements are always CORRECT, except...

a. For a real number $k$, $A + kI$ is also diagonalizable

b. If $A$ is invertible, then so are $A^{-1}$ and $A^{T}$

c. $A$ has $n$ different eigen values

d. Eigen vectors of $A$ forms basis of $R^{n}$

## Hint

Diagonalizable means there are $n$ linearly independent eigenvectors. Distinct eigenvalues are sufficient for that, not necessary.

## Solution

If $A = PDP^{-1}$ with $D$ diagonal:

- a. $A + kI = P(D + kI)P^{-1}$ and $D + kI$ is diagonal, so $A + kI$ is diagonalizable.
- b. Invertibility gives $A^{-1}$ and $A^{T}$ invertible, independently of diagonalizability.
- d. The $n$ columns of $P$ are linearly independent eigenvectors, forming a basis of $R^{n}$.
- c. Not always: $A = I$ is diagonalizable with the single eigenvalue $1$ repeated $n$ times.

So c is the exception.

## Rubric Notes

Moodle review: Question 38, Incorrect, Mark 0.00 out of 1.00. The selected answer a was marked wrong. The document does not print the key. The discussion annotation on page 13 highlights b.

