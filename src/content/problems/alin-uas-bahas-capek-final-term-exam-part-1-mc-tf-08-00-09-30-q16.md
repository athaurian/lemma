---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q16"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 16
question_label: "16"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(W^{\perp})^{\perp} = W$'
  - key: 'b'
    text: '$V^{\perp} = \{0\}$'
  - key: 'c'
    text: '$W \cup W^{\perp} = V$'
  - key: 'd'
    text: 'If $u \in W$ and $u \in W^{\perp}$, then $u = 0$'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 7)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given vector space $V$ and subspace $W$, the INCORRECT statement about orthogonal complement is...

a. $(W^{\perp})^{\perp} = W$

b. $V^{\perp} = \{0\}$

c. $W \cup W^{\perp} = V$

d. If $u \in W$ and $u \in W^{\perp}$, then $u = 0$

## Hint

For a finite-dimensional inner product space, $V$ decomposes as a direct sum of $W$ and its orthogonal complement.

## Solution

- a. Correct for finite-dimensional $V$: $(W^{\perp})^{\perp} = W$.
- b. Correct: every vector is orthogonal to $0$ only, so $V^{\perp} = \{0\}$.
- c. Incorrect: the right statement is $V = W \oplus W^{\perp}$ (direct sum), not the union. The union is not even a subspace in general, for example in $R^{2}$ with $W$ the $x$-axis, $(1,1) = (1,0) + (0,1)$ lies in neither $W$ nor $W^{\perp}$.
- d. Correct: $u$ is orthogonal to itself, so $u \cdot u = 0$, hence $u = 0$.

## Rubric Notes

Moodle review: Question 16, Correct, Mark 1.00 out of 1.00. Accepted answer: $W \cup W^{\perp} = V$.

