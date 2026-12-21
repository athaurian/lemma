---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q01"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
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
  - key: "a"
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^{T})$'
  - key: "b"
    text: '$\operatorname{Row}(A) = \operatorname{Coll}(A)$'
  - key: "c"
    text: 'all answer MAY be true'
  - key: "d"
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Question 1 is printed on page 1 and repeated with annotations on page 2, where the accepted answer 'all answer MAY be true' is highlighted."
---

## Problem

If $A$ is a square matrix, then the statement that MAY be True is...

a. $\operatorname{Row}(A) = \operatorname{Row}(A^{T})$

b. $\operatorname{Row}(A) = \operatorname{Coll}(A)$

c. all answer MAY be true

d. $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$

## Hint

The rows of $A^{T}$ are exactly the columns of $A$. For the other two, try a symmetric matrix.

## Solution

- d is always true: $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$, because transposing turns rows into columns.
- a is true for a symmetric matrix, where $A = A^{T}$, hence $\operatorname{Row}(A) = \operatorname{Row}(A^{T})$.
- b is also true for a symmetric matrix, since then $\operatorname{Row}(A) = \operatorname{Coll}(A^{T}) = \operatorname{Coll}(A)$.

For a symmetric matrix all the statements are true at once, so every answer MAY be true. The answer is **c**.

## Rubric Notes

Moodle review: Question 1, Incorrect, Mark 0.00 out of 1.00. The selected answer $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$ is crossed out and 'all answer MAY be true' is highlighted in the discussion.
