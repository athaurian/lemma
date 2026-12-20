---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q43"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 43
question_label: "43"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
has_diagram: false
has_illegible: false
---

## Problem

$A$ and $B$ are two different matrices of the same size. If eigen values of $A$ equal eigen values of $B$, then $A$ and $B$ has the same eigen spaces.

## Hint

Eigenspaces depend on the eigenvectors, not only on the eigenvalues. Look for two matrices with the same eigenvalue but different eigenspaces.

## Solution

The statement is false. Take

$$A = I_{2} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}.$$

Both have the single eigenvalue $1$, but $E_{1}(A) = R^{2}$ while $E_{1}(B) = \operatorname{span}\{(1,0)\}$. Same eigenvalues, different eigenspaces.

## Rubric Notes

Moodle review: Question 43, Correct, Mark 1.00 out of 1.00. Accepted answer: False.

