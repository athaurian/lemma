---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q28"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 28
question_label: "28"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Matrix $P$ is unique'
  - key: 'b'
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(D)$'
  - key: 'c'
    text: 'Matrix $D$ is unique'
  - key: 'd'
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(P)$'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

If $A_{n \times n}$ is diagonalizable by $P$ to matrix $D$, then...

a. Matrix $P$ is unique

b. $\operatorname{Rank}(A) = \operatorname{rank}(D)$

c. Matrix $D$ is unique

d. $\operatorname{Rank}(A) = \operatorname{rank}(P)$

## Hint

$A = PDP^{-1}$ with $P$ invertible makes $A$ and $D$ similar. Similar matrices share rank.

## Solution

$A = PDP^{-1}$ with $P$ invertible means $A$ and $D$ are similar, and similar matrices have the same rank, so b is true.

The others fail: $P$ is not unique (its columns can be rescaled), $D$ is not unique (the eigenvalues can be reordered on the diagonal), and $\operatorname{rank}(P) = n$ while $\operatorname{rank}(A)$ can be smaller (for example a diagonalizable singular $A$ with a zero eigenvalue).

## Rubric Notes

Moodle review: Question 28, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Rank}(A) = \operatorname{rank}(D)$.

