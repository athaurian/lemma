---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q42"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 42
question_label: "42"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ is diagonalizable'
  - key: "b"
    text: 'Algebraic multiplicity of eigen value $3$ equals its geometric multiplicity'
  - key: "c"
    text: '$A$ has $2$ different eigen values'
  - key: "d"
    text: '$\operatorname{Det}(A + I) = 0$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The spectrum and diagonalizability were checked with SymPy: eigenvalues 3 (multiplicity 1) and -1 (multiplicity 2), with geometric multiplicity 1 for -1."
---

## Problem

Given $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, the following statements are CORRECT, **except**...

a. $A$ is diagonalizable

b. Algebraic multiplicity of eigen value $3$ equals its geometric multiplicity

c. $A$ has $2$ different eigen values

d. $\operatorname{Det}(A + I) = 0$

## Hint

Compute the characteristic polynomial, then compare the algebraic and geometric multiplicities of each eigenvalue.

## Solution

Expanding $\det(A - \lambda I)$ gives

$$\det(A - \lambda I) = -(\lambda - 3)(\lambda + 1)^{2},$$

so the eigenvalues are $3$ (algebraic multiplicity 1) and $-1$ (algebraic multiplicity 2).

- b. is correct: for $\lambda = 3$ both multiplicities are 1.
- c. is correct: there are exactly two distinct eigenvalues, $3$ and $-1$.
- d. is correct: $\det(A + I) = 0$ because $-1$ is an eigenvalue.
- a. is incorrect: $A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$ has rank 2, so $\dim E_{-1} = 1 < 2$, and $A$ is not diagonalizable.

The answer is **a**. A SymPy check confirms that $A$ is not diagonalizable.

## Rubric Notes

Moodle review: Question 42, Correct, Mark 1.00 out of 1.00. Accepted answer: option a. The discussion writes 'manifesting alin dpt A + I' next to the question.
