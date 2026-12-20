---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q39"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 39
question_label: "39"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Every eigen value corresponds to a single eigen vector'
  - key: 'b'
    text: '$A$ has at least 1 eigen value'
  - key: 'c'
    text: 'If $A$ has zero as its eigen value, then $\operatorname{rref}(A)$ has row of zeros'
  - key: 'd'
    text: 'Eigen values may be fractions (not integers)'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 14)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 14)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Statement b holds over the complex numbers by the fundamental theorem of algebra. Over the reals a rotation has no eigenvalue, but the course works with complex eigenvalues."
---

## Problem

INCORRECT statement about eigen values of $A_{n \times n}$ is ....

a. Every eigen value corresponds to a single eigen vector

b. $A$ has at least 1 eigen value

c. If $A$ has zero as its eigen value, then $\operatorname{rref}(A)$ has row of zeros

d. Eigen values may be fractions (not integers)

## Hint

An eigenvalue is a root of the characteristic polynomial. How many eigenvectors does one eigenvalue have?

## Solution

- a. Incorrect: an eigenvalue has infinitely many eigenvectors, since the eigenspace $E_{\lambda}$ has dimension at least 1 and every nonzero vector in it is an eigenvector (for example, all scalar multiples).
- b. Correct over the complex numbers: the characteristic polynomial of degree $n \ge 1$ has at least one root.
- c. Correct: a zero eigenvalue means $\det(A) = 0$, so $A$ is not of full rank and its reduced row echelon form contains a zero row.
- d. Correct: eigenvalues are roots of the characteristic polynomial and can be any real (or complex) numbers, fractions included.

## Rubric Notes

Moodle review: Question 39, Correct, Mark 1.00 out of 1.00. Accepted answer: Every eigen value corresponds to a single eigen vector.

