---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q26"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 26
question_label: "26"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Eigen space of a matrix'
  - key: "b"
    text: 'Solution set of a homogenous SLE'
  - key: "c"
    text: 'The set of all eigen vectors corresponding to one eigen value'
  - key: "d"
    text: 'Kernel of a linear operation in Euclidean space'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are vector spaces that serves as a null space of a matrix, except ....

a. Eigen space of a matrix

b. Solution set of a homogenous SLE

c. The set of all eigen vectors corresponding to one eigen value

d. Kernel of a linear operation in Euclidean space

## Hint

A null space is closed under addition and scalar multiplication, so it must contain the zero vector.

## Solution

- a. The eigenspace $E_{\lambda} = \operatorname{Null}(A - \lambda I)$ is a null space.
- b. The solution set of a homogeneous system is $\operatorname{Null}(A)$.
- d. The kernel of a linear operator is the null space of its matrix.
- c. is not a vector space: the zero vector is not an eigenvector, so the set of eigenvectors for one eigenvalue is not closed under scalar multiplication by 0 and does not contain the origin. Its span, the eigenspace, is a vector space.

The answer is **c**.

## Rubric Notes

Moodle review: Question 26, Correct, Mark 1.00 out of 1.00. Accepted answer: the set of all eigen vectors corresponding to one eigen value.
