---
id: "alin-uas-notes-alin-uas-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 7
question_label: "Misal"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten source. The entry 4 of A is written in a closed style that resembles 9; it is read as 4 because the notes' own checks A u = (10, 24), A v = (2, 8) = 2v and A w = (0, 4) = w are exact for A = [[2, 0], [4, 1]]."
---

## Problem

Misal: mana yg vektor eigen?
$$A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}, \qquad \bar{u} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}, \qquad \bar{v} = \begin{bmatrix} 1 \\ 4 \end{bmatrix}, \qquad \bar{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}$$

## Hint

A nonzero vector $x$ is an eigenvector of $A$ when $Ax = \lambda x$ for a single scalar $\lambda$: every component of $Ax$ must equal $\lambda$ times the corresponding component of $x$.

## Solution

Compute the three products:
$$A\bar{u} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 10 \\ 24 \end{bmatrix}, \qquad
A\bar{v} = \begin{bmatrix} 2 \\ 8 \end{bmatrix}, \qquad
A\bar{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}.$$

- For $\bar{u}$: $A\bar{u} = \lambda\bar{u}$ would need $10 = 5\lambda$ and $24 = 4\lambda$, that is $\lambda = 2$ and $\lambda = 6$ at the same time. Impossible: $\bar{u}$ is not an eigenvector.
- For $\bar{v}$: $A\bar{v} = \begin{bmatrix} 2 \\ 8 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 4 \end{bmatrix} = 2\bar{v}$. The vector $\bar{v}$ is an eigenvector with eigenvalue $\lambda = 2$.
- For $\bar{w}$: $A\bar{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix} = 1\begin{bmatrix} 0 \\ 4 \end{bmatrix} = 1\bar{w}$. The vector $\bar{w}$ is an eigenvector with eigenvalue $\lambda = 1$.

Answer: $\bar{v}$ and $\bar{w}$ are eigenvectors, with eigenvalues $2$ and $1$ respectively, while $\bar{u}$ is not an eigenvector.

Two conventions worth remembering: the zero vector is never an eigenvector, but an eigenvalue may well be zero.