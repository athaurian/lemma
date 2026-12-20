---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q24"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 24
question_label: "24"
points: 1
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'If $A$ is a standard matrix of linear transformation $T$, then $T$ is an isomorphism.'
  - key: 'b'
    text: '$A$ has eigen values other than $0$.'
  - key: 'c'
    text: '$(\operatorname{Coll}(A))^{\perp} = 0$'
  - key: 'd'
    text: '$A$ is diagonalizable'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The source writes (Coll(A)) with the perpendicular sign as = 0 rather than = {0}."
---

## Problem

These statements are equivalent to 'A has inverse.', except...

a. If $A$ is a standard matrix of linear transformation $T$, then $T$ is an isomorphism.

b. $A$ has eigen values other than $0$.

c. $(\operatorname{Coll}(A))^{\perp} = 0$

d. $A$ is diagonalizable

## Hint

Invertibility is equivalent to a list of rank and eigenvalue conditions. Check each option against that list, and look for a property that invertibility neither implies nor is implied by.

## Solution

For a square matrix $A$, the following are equivalent to invertibility: $T(x) = Ax$ is an isomorphism, $0$ is not an eigenvalue, and $\operatorname{Coll}(A) = R^{n}$, which is the same as $(\operatorname{Coll}(A))^{\perp} = \{0\}$. Options a, b, and c are therefore equivalent to invertibility.

Option d is not: the zero matrix is diagonalizable but not invertible, and the shear $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is invertible but not diagonalizable. So diagonalizability is the exception.

## Rubric Notes

Moodle review: Question 24, Correct, Mark 1.00 out of 1.00. Accepted answer: $A$ is diagonalizable.

