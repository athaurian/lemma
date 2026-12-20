---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q01"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 1
question_label: "1"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^{T})$'
  - key: 'b'
    text: '$\operatorname{Row}(A) = \operatorname{Coll}(A)$'
  - key: 'c'
    text: 'all answer MAY be true'
  - key: 'd'
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$'
correct_choice: 'c'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The printed key is not visible. The selected answer Row(A^T) = Coll(A) is marked incorrect, and the discussion annotation on page 2 highlights 'all answer MAY be true'."
---

## Problem

If $A$ is a square matrix, then the statement that MAY be True is...

a. $\operatorname{Row}(A) = \operatorname{Row}(A^{T})$

b. $\operatorname{Row}(A) = \operatorname{Coll}(A)$

c. all answer MAY be true

d. $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$

## Hint

For any matrix $A$, the row space of $A^{T}$ is the column space of $A$. A symmetric matrix makes the row space and the column space coincide.

## Solution

For every matrix $A$ the identity $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$ holds. The identity $\operatorname{Row}(A) = \operatorname{Coll}(A)$ also holds in many cases, for example whenever $A$ is symmetric or invertible. Taking $A = I$ (square and symmetric),

$$\operatorname{Row}(I) = \operatorname{Row}(I^{T}) = \operatorname{Coll}(I) = R^{n},$$

so statements a, b, and d can all be true for the same matrix. Hence the statement that may be true is "all answer MAY be true".

## Rubric Notes

Moodle review: Question 1, Incorrect, Mark 0.00 out of 1.00. The selected answer $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$ was marked wrong. The document does not print the key. The discussion annotation on page 2 highlights "all answer MAY be true".

