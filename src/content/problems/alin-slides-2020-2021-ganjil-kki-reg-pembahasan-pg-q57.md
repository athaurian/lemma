---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q57"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 57
question_label: "57"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a - b + c - d$'
  - key: "b"
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$'
  - key: "c"
    text: '$T(A) = \det(A)$'
  - key: "d"
    text: '$T : A \mapsto \operatorname{trace}(A)$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given function $T$ that maps $2 \times 2$ matrix to the set of real number, an example of a **non** linear transformation is....

a. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a - b + c - d$

b. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$

c. $T(A) = \det(A)$

d. $T : A \mapsto \operatorname{trace}(A)$

## Hint

Test additivity on a concrete pair of matrices, for example two matrices whose product term interacts.

## Solution

- a. is linear: it is a linear combination of the entries.
- b. is the zero map, which is linear.
- d. is linear: $\operatorname{trace}(A + B) = \operatorname{trace}(A) + \operatorname{trace}(B)$ and $\operatorname{trace}(kA) = k\operatorname{trace}(A)$.
- c. is not linear: $\det(A + B) \neq \det(A) + \det(B)$ in general. For example with $A = B = I_{2}$, $\det(A + B) = \det(2I) = 4$ while $\det(A) + \det(B) = 2$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 57, Correct, Mark 1.00 out of 1.00. Accepted answer: $T(A) = \det(A)$.
