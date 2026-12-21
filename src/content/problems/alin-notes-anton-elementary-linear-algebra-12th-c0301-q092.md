---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q092"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 92
question_label: "5.1 Exercise 27"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q092.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a $3 \times 3$ matrix $A$ that has eigenvalues $1$, $-1$, and $0$, and for which

$$\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}, \quad \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \quad \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}$$

are their corresponding eigenvectors.

## Hint

If the eigenvectors form the columns of $P$ and the eigenvalues fill the diagonal of $D$, then $A = PDP^{-1}$.

## Solution

Let

$$P = \begin{bmatrix} 1 & 1 & 1 \\ -1 & 1 & -1 \\ 1 & 0 & 0 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

so the columns of $P$ are the given eigenvectors and the diagonal entries of $D$ are their eigenvalues.

$$P^{-1} = \begin{bmatrix} 0 & 0 & 1 \\ 1/2 & 1/2 & 1/2 \\ -1/2 & 1/2 & -1/2 \end{bmatrix},$$

so

$$A = PDP^{-1} = \begin{bmatrix} -1/2 & -1/2 & 1 \\ -1/2 & -1/2 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$

Check:

$$A\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ -1 \\ 0 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

So the eigenvalues are indeed $1$, $-1$, and $0$, with the prescribed eigenvectors.
