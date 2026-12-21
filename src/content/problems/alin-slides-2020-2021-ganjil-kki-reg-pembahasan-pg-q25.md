---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q25"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 25
question_label: "25"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'The set consisting of row vectors of $A$ is orthonormal.'
  - key: "b"
    text: 'SLE $Ax = \mathbf{b}$ is consistent with one solution'
  - key: "c"
    text: 'If $A$ is diagonalizable, then $A$ has different $n$ eigen values.'
  - key: "d"
    text: 'If $A$ is similar with a diagonal matrix, then there exists orthonormal basis of $R^{n}$ consisting of eigen vectors of $A$.'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The discussion highlights b, but b is true for every orthogonal matrix: an orthogonal matrix is invertible, so Ax = b has exactly one solution. Option c is the statement that can be incorrect."
---

## Problem

Statement about orthogonal matrix $A_{n \times n}$ that may be INCORRECT is ...

a. The set consisting of row vectors of $A$ is orthonormal.

b. SLE $Ax = \mathbf{b}$ is consistent with one solution

c. If $A$ is diagonalizable, then $A$ has different $n$ eigen values.

d. If $A$ is similar with a diagonal matrix, then there exists orthonormal basis of $R^{n}$ consisting of eigen vectors of $A$.

## Hint

An orthogonal matrix satisfies $A^{T}A = I$. Test the statements on the identity matrix.

## Solution

For an orthogonal matrix $A$, $A^{T}A = I$, so $A$ is invertible and its rows are orthonormal.

- a. is true by definition.
- b. is true: $A$ is invertible, so $Ax = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
- c. may be incorrect: $A = I$ is orthogonal and diagonalizable, but all its $n$ eigenvalues equal 1. The valid theorem runs the other way, $n$ distinct eigenvalues imply diagonalizability.
- d. is true when $A$ is diagonalizable over $R$: $A$ is normal, so its eigenspaces are orthogonal and the eigenvectors can be chosen orthonormal.

The answer is **c**.

## Rubric Notes

Moodle review: Question 25, Incorrect, Mark 0.00 out of 1.00. The selected answer a is crossed out and option b is highlighted in the discussion, with the note $A = A^{T}$ and '→ Theorem' next to c.
