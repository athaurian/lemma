---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 38
question_label: "Chapter 5 Supplementary Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a $3 \times 3$ matrix $A$ that has eigenvalues $\lambda = 0$, $1$, and $-1$ with corresponding eigenvectors

$$\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \quad \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}, \quad \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$

respectively.

## Hint

Use $A = PDP^{-1}$, where the columns of $P$ are the given eigenvectors and $D$ is the diagonal matrix of the eigenvalues.

## Solution

Take

$$P = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -1 & 1 \\ -1 & 1 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}.$$

Then $A = PDP^{-1}$ has the required eigenpairs, and computing gives

$$A = \begin{bmatrix} 1 & 0 & 0 \\ -1 & -1/2 & -1/2 \\ 1 & -1/2 & -1/2 \end{bmatrix}.$$

Check: $A(0,1,-1)^T = 0$, $A(1,-1,1)^T = (1,-1,1)^T$, and $A(0,1,1)^T = (0,-1,-1)^T = -(0,1,1)^T$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q38.py` checks $A$ against each eigenpair.
