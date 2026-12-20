---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q48"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 48
question_label: "48"
points: 1
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Reflection over the origin $(0, 0)$'
  - key: 'b'
    text: 'Reflection over $y = 2x$'
  - key: 'c'
    text: 'Projection onto $y = 2x$'
  - key: 'd'
    text: '$90^{\circ}$ rotation counter clock wise'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 17)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 17)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The handwritten table next to the options lists the projection matrix [[0.2, 0.4], [0.4, 0.8]] with eigenvalues 0 and 1 and nullity 1. It is a student annotation, not an official rubric, and is not transcribed."
---

## Problem

Example of a linear transformation that has transformation matrix with determinant equal to zero is....

a. Reflection over the origin $(0, 0)$

b. Reflection over $y = 2x$

c. Projection onto $y = 2x$

d. $90^{\circ}$ rotation counter clock wise

## Hint

A transformation has a singular matrix exactly when it is not invertible, that is, when something nonzero maps to zero.

## Solution

Reflections and rotations are invertible, so their matrices have nonzero determinant (of absolute value $1$).

The projection onto the line $y = 2x$ sends every vector perpendicular to that line, such as $(-2,1)$, to $0$. Its kernel is nontrivial, so it is not invertible and its matrix has determinant $0$. In coordinates along $(2,1)$,

$$P = \frac{1}{5}\begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix}, \qquad \det(P) = \frac{1}{25}(4 - 4) = 0.$$

## Rubric Notes

Moodle review: Question 48, Correct, Mark 1.00 out of 1.00. Accepted answer: Projection onto $y = 2x$.

