---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q36"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 36
question_label: "36"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'If $A$ is invertible then so is $B^{2}$'
  - key: 'b'
    text: '$A^{2}$ is similar to $B^{2}$'
  - key: 'c'
    text: '$\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$'
  - key: 'd'
    text: '$A$ and $B$ has the same characteristic equation'
correct_choice: 'c'
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 13)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The Moodle key accepted c as the exception, but all four statements are true for similar matrices, so the item has no valid exception."
---

## Problem

If $A$ and $B$ are square matrices of size $n \times n$ and $A$ is similar to $B$, then these statements are CORRECT, except...

a. If $A$ is invertible then so is $B^{2}$

b. $A^{2}$ is similar to $B^{2}$

c. $\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$

d. $A$ and $B$ has the same characteristic equation

## Hint

Similar matrices share every similarity invariant: characteristic polynomial, trace of powers, and invertibility.

## Solution

If $B = P^{-1}AP$ with $P$ invertible, then:

- a. $A$ invertible makes $B$ invertible, so $B^{2}$ is invertible.
- b. $A^{2} = P B^{2} P^{-1}$, so $A^{2}$ and $B^{2}$ are similar.
- c. Similar matrices have equal trace, and $A^{2}$ is similar to $B^{2}$, so $\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$.
- d. $\det(A - tI) = \det(B - tI)$ because $A - tI = P(B - tI)P^{-1}$.

All four statements are correct, so the item has no valid exception. The Moodle key accepted c.

## Rubric Notes

Moodle review: Question 36, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Trace}(A^{2}) = \operatorname{Trace}(B^{2})$ (c).

[Verification Note: trace is similarity invariant and $A^{2}$ is similar to $B^{2}$, so c is true. The item has no exception.]

