---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q25"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 25
question_label: "25"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'The set consisting of row vectors of $A$ is orthonormal.'
  - key: 'b'
    text: 'SLE $Ax = b$ is consistent with one solution'
  - key: 'c'
    text: 'If $A$ is diagonalizable, then $A$ has different $n$ eigen values.'
  - key: 'd'
    text: 'If $A$ is similar with a diagonal matrix, then there exists orthonormal basis of $R^{n}$ consisting of eigen vectors of $A$.'
correct_choice: 'c'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 10)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible: the selected answer a is marked incorrect, and the discussion annotation highlights b."
  - "Option d is true for orthogonal matrices because they are normal and therefore orthogonally diagonalizable."
---

## Problem

Statement about orthogonal matrix $A_{n \times n}$ that may be INCORRECT is ...

a. The set consisting of row vectors of $A$ is orthonormal.

b. SLE $Ax = b$ is consistent with one solution

c. If $A$ is diagonalizable, then $A$ has different $n$ eigen values.

d. If $A$ is similar with a diagonal matrix, then there exists orthonormal basis of $R^{n}$ consisting of eigen vectors of $A$.

## Hint

An orthogonal matrix is invertible, and its rows and columns are orthonormal. For c, test $A = I$.

## Solution

For an orthogonal matrix $A$, $A^{T}A = I$, so $A$ is invertible.

- a. True: the rows (and columns) are orthonormal.
- b. True: invertibility gives exactly one solution for every $b$.
- c. Not always true: $A = I$ is diagonalizable but has only the eigenvalue $1$, with algebraic multiplicity $n$. Diagonalizable only guarantees $n$ linearly independent eigenvectors, not $n$ distinct eigenvalues.
- d. True: an orthogonal matrix is normal, so by the spectral theorem there is an orthonormal basis of eigenvectors, and if it is similar to a diagonal matrix this basis diagonalizes it.

Hence c may be incorrect.

## Rubric Notes

Moodle review: Question 25, Incorrect, Mark 0.00 out of 1.00. The selected answer a was marked wrong. The document does not print the key. The discussion annotation on page 10 highlights b.

