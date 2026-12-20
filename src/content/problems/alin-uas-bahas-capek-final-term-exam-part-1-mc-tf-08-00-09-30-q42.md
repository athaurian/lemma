---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q42"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 42
question_label: "42"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A$ is diagonalizable'
  - key: 'b'
    text: 'Algebraic multiplicity of eigen value $3$ equals its geometric multiplicity'
  - key: 'c'
    text: '$A$ has $2$ different eigen values'
  - key: 'd'
    text: '$\operatorname{Det}(A + I) = 0$'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, the following statements are CORRECT, except...

a. $A$ is diagonalizable

b. Algebraic multiplicity of eigen value $3$ equals its geometric multiplicity

c. $A$ has $2$ different eigen values

d. $\operatorname{Det}(A + I) = 0$

## Hint

Compute the characteristic polynomial, then compare geometric and algebraic multiplicities for the repeated eigenvalue.

## Solution

$$\det(A - tI) = -(t + 1)^{2}(t - 3),$$

so the eigenvalues are $-1$ (algebraic multiplicity $2$) and $3$ (algebraic multiplicity $1$).

- b. For the simple eigenvalue $3$, $\operatorname{GM}(3) = 1 = \operatorname{AM}(3)$.
- c. There are exactly two distinct eigenvalues, $-1$ and $3$.
- d. $\det(A + I) = 0$ because $-1$ is an eigenvalue.

For a:

$$A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$$

has rank $2$, so $\operatorname{GM}(-1) = 3 - 2 = 1 < 2 = \operatorname{AM}(-1)$, and $A$ is not diagonalizable. Hence a is the exception.

## Rubric Notes

Moodle review: Question 42, Correct, Mark 1.00 out of 1.00. Accepted answer: $A$ is diagonalizable.

