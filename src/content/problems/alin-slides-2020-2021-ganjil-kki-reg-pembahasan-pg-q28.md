---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q28"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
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
  - key: "a"
    text: 'Matrix $P$ is unique'
  - key: "b"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(D)$'
  - key: "c"
    text: 'Matrix $D$ is unique'
  - key: "d"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(P)$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 11)"
rubric_files: []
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

$A = PDP^{-1}$ with $P$ invertible, and the rank of the diagonal matrix counts its nonzero eigenvalues.

## Solution

$A = PDP^{-1}$ with $P$ invertible, so multiplication by $P$ or $P^{-1}$ preserves rank:

$$\operatorname{rank}(A) = \operatorname{rank}(D).$$

So **b** is correct.

- a. is false: $P$ can be rescaled column by column.
- c. is false: the diagonal entries of $D$ can be permuted.
- d. is false in general: $P$ is invertible, so $\operatorname{rank}(P) = n$, while $A$ may be singular.

## Rubric Notes

Moodle review: Question 28, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Rank}(A) = \operatorname{rank}(D)$.
