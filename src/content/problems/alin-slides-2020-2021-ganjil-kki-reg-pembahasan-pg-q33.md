---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q33"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 33
question_label: "33"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Geometric multiplicity of an eigen value is less than or equal to its algebraic multiplicity for any matrix $A$.

## Hint

The geometric multiplicity is the dimension of the eigenspace, and the algebraic multiplicity counts the eigenvalue as a root of the characteristic polynomial.

## Solution

The eigenspace $E_{\lambda} = \operatorname{Null}(A - \lambda I)$ is a subspace of the generalized eigenspace, whose dimension is the algebraic multiplicity of $\lambda$. Equivalently, choosing a basis of $E_{\lambda}$ and completing it to a basis of $R^{n}$, the matrix of $A$ is block triangular with the $\lambda I$ block appearing $\dim E_{\lambda}$ times on the diagonal. Hence the exponent of $(\lambda - t)$ in the characteristic polynomial is at least $\dim E_{\lambda}$:

$$1 \le \operatorname{mg}(\lambda) \le \operatorname{ma}(\lambda).$$

The statement is **True**.

## Rubric Notes

Moodle review: Question 33, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
