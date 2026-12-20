---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q31"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 31
question_label: "31"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
has_diagram: false
has_illegible: false
---

## Problem

If $A$ is similar to $B$, then $A$ and $B$ has the same inverse.

## Hint

Similarity means $B = P^{-1}AP$. Conjugate the inverse the same way.

## Solution

The statement is false. If $B = P^{-1}AP$ and $A$ is invertible, then

$$B^{-1} = P^{-1}A^{-1}P,$$

which is similar to $A^{-1}$ but not equal to it in general. For example $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $B = P^{-1}AP = \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}$ with $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ have $B^{-1} = \begin{pmatrix} 1 & 1/2 \\ 0 & 1/2 \end{pmatrix} \neq A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1/2 \end{pmatrix}$.

## Rubric Notes

Moodle review: Question 31, Correct, Mark 1.00 out of 1.00. Accepted answer: False.