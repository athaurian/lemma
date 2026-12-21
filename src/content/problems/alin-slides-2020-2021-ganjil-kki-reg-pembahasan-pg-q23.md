---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q23"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 23
question_label: "23"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{b}$ can be represented as linear combination of column vectors of $A$.'
  - key: "b"
    text: 'The solution of SLE and the solution of its normal system are the same'
  - key: "c"
    text: 'Augmented matrix and coefficients matrix of the SPL has the same nullity'
  - key: "d"
    text: '$\mathbf{b}$ is in $\operatorname{Coll}(A)$.'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given that $A\mathbf{x} = \mathbf{b}$ is consistent, the statement that may be INCORRECT is ...

a. $\mathbf{b}$ can be represented as linear combination of column vectors of $A$.

b. The solution of SLE and the solution of its normal system are the same

c. Augmented matrix and coefficients matrix of the SPL has the same nullity

d. $\mathbf{b}$ is in $\operatorname{Coll}(A)$.

## Hint

Consistency means $\operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}])$, then compare nullities using the column counts.

## Solution

Consistency of $A\mathbf{x} = \mathbf{b}$ means $\mathbf{b} \in \operatorname{Coll}(A)$, which makes a and d true.

- b. is true: any solution of $A\mathbf{x} = \mathbf{b}$ satisfies the normal equation $A^{T}A\mathbf{x} = A^{T}\mathbf{b}$, and conversely a normal solution $\mathbf{x}$ has $A\mathbf{x} - \mathbf{b} \in \operatorname{Coll}(A) \cap \operatorname{Coll}(A)^{\perp} = \{0\}$.
- c. is incorrect: the augmented matrix has one more column than $A$, and the ranks agree, so $\operatorname{nullity}([A \mid \mathbf{b}]) = \operatorname{nullity}(A) + 1$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 23, Incorrect, Mark 0.00 out of 1.00. The selected answer b is crossed out and option c is highlighted. The discussion underlines a and d.
