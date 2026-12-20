---
id: "alin-notes-7-1-nve-shared-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 15
question_label: "Basis ruang eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 40)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide writes a = -1/4 t and basis [-1/4; 1], but 4a - b = 0 gives a = b/4, so the sign on the slide is a typo. The basis [1; 4] is used here."
---

## Problem

Basis ruang eigen

$$A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}$$

Tentukan ruang eeigen $A$ untuk nilai eigen $2$

## Hint

$E_2 = \operatorname{Null}(A - 2I)$. Solve $(A - 2I)x = 0$ by row reduction.

## Solution

First note that $A\begin{bmatrix} 1 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 8 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 4 \end{bmatrix}$, so $2$ is indeed an eigenvalue.

$$E_2 = \operatorname{Null}(A - 2I) = \operatorname{Null}\begin{bmatrix} 0 & 0 \\ 4 & -1 \end{bmatrix}.$$

Solve

$$\begin{bmatrix} 0 & 0 \\ 4 & -1 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

The first row gives nothing; the second gives $4a - b = 0$, so $b = 4a$. Writing $a = t$,

$$\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} t \\ 4t \end{bmatrix} = t\begin{bmatrix} 1 \\ 4 \end{bmatrix}, \qquad t \in \mathbb{R}.$$

Therefore

$$E_2 = \left\{ t\begin{bmatrix} 1 \\ 4 \end{bmatrix} : t \in \mathbb{R} \right\},$$

and a basis is $\left\{ \begin{bmatrix} 1 \\ 4 \end{bmatrix} \right\}$ (equivalently $\left\{ \begin{bmatrix} 1/4 \\ 1 \end{bmatrix} \right\}$).

The slide writes $a = -\frac{1}{4}t$ and basis $\begin{bmatrix} -1/4 \\ 1 \end{bmatrix}$. Row reduction gives $a = \frac{1}{4}b$, so the sign on the slide is a typo.
