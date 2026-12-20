---
id: "alin-uas-notes-alin-uas-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 11
question_label: "Contoh: Menentukan ruang eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: Menentukan ruang eigen $E_\lambda$. $\lambda = 3$ salah satu nilai eigen $A$. Akan ditentukan semua vektor eigen yang bersesuaian dengan $\lambda = 3$.
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}$$

## Hint

Solve the homogeneous system $(A - 3I)\bar{x} = \bar{0}$ by row reduction: the eigenvectors for $\lambda = 3$ are exactly the nonzero solutions.

## Solution

The eigenvectors for $\lambda = 3$ are the nonzero vectors of $E_3 = \operatorname{Null}(A - 3I)$. Form
$$A - 3I = \begin{bmatrix} 1-3 & 1 & 1 \\ 0 & 3-3 & 3 \\ -2 & 1 & 1-3 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \\ -2 & 1 & -2 \end{bmatrix}.$$
The system $(A-3I)\bar{x} = \bar{0}$ reads
$$-2x_1 + x_2 + x_3 = 0, \qquad 3x_3 = 0, \qquad -2x_1 + x_2 - 2x_3 = 0.$$
The second equation gives $x_3 = 0$. Substituting into the first gives $-2x_1 + x_2 = 0$, that is $x_2 = 2x_1$, and the third equation reduces to the same condition $-2x_1 + x_2 = 0$. Hence the general solution is
$$\bar{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} a \\ 2a \\ 0 \end{bmatrix} = a\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \qquad a \in \mathbb{R}.$$
Therefore
$$E_3 = \operatorname{Null}(A - 3I) = \left\{ a\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} : a \in \mathbb{R} \right\},$$
with basis $\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} \right\}$, and the eigenvectors corresponding to $\lambda = 3$ are
$$a\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \qquad a \ne 0.$$
As a check, $A\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \\ 0 \end{bmatrix} = 3\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}$.