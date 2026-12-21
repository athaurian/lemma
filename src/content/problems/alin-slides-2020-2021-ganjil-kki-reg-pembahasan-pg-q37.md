---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q37"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 37
question_label: "37"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'There exists $\mathbf{x}$ such that $A\mathbf{x} = a\mathbf{x}$'
  - key: "b"
    text: '$a$ is a solution of characteristic equation $\det(A - aI) = 0$'
  - key: "c"
    text: '$\operatorname{Det}(aI - A) = 0$'
  - key: "d"
    text: 'There exists a nontrivial solution for homogenous SLE $A\mathbf{x} = a\mathbf{x}$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

The statement that is NOT equivalent to '$a$ is an eigen value of $A$' is...

a. There exists $\mathbf{x}$ such that $A\mathbf{x} = a\mathbf{x}$

b. $a$ is a solution of characteristic equation $\det(A - aI) = 0$

c. $\operatorname{Det}(aI - A) = 0$

d. There exists a nontrivial solution for homogenous SLE $A\mathbf{x} = a\mathbf{x}$

## Hint

The definition of an eigenvalue requires a nonzero eigenvector.

## Solution

- b. and c. are equivalent to $a$ being an eigenvalue, since $\det(aI - A) = (-1)^{n}\det(A - aI)$ and the characteristic equation is exactly $\det(A - aI) = 0$.
- d. is equivalent: $A\mathbf{x} = a\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$ means $(A - aI)\mathbf{x} = \mathbf{0}$ has a nontrivial solution.
- a. is not equivalent: $\mathbf{x} = \mathbf{0}$ satisfies $A\mathbf{x} = a\mathbf{x}$ for every $a$, so this statement is always true, while being an eigenvalue is not.

The answer is **a**.

## Rubric Notes

Moodle review: Question 37, Correct, Mark 1.00 out of 1.00. Accepted answer: option a.
