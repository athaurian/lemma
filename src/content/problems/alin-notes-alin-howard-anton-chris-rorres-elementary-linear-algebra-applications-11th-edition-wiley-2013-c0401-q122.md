---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 32
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","True","False","True","True","True","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is a square matrix, then $AA^T$ and $A^TA$ are orthogonally diagonalizable.

(b) If $\mathbf{v}_1$ and $\mathbf{v}_2$ are eigenvectors from distinct eigenspaces of a symmetric matrix with real entries, then
$$\|\mathbf{v}_1 + \mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + \|\mathbf{v}_2\|^2$$

(c) Every orthogonal matrix is orthogonally diagonalizable.

(d) If $A$ is both invertible and orthogonally diagonalizable, then $A^{-1}$ is orthogonally diagonalizable.

(e) Every eigenvalue of an orthogonal matrix has absolute value 1.

(f) If $A$ is an $n \times n$ orthogonally diagonalizable matrix, then there exists an orthonormal basis for $R^n$ consisting of eigenvectors of $A$.

(g) If $A$ is orthogonally diagonalizable, then $A$ has real eigenvalues.

## Hint

Orthogonally diagonalizable means symmetric. Orthogonal matrices need not be symmetric, and a symmetric matrix has real eigenvalues.

## Solution

(a) True. $AA^T$ and $A^TA$ are symmetric, since $(AA^T)^T = AA^T$ and $(A^TA)^T = A^TA$, and every symmetric matrix is orthogonally diagonalizable.

(b) True. Symmetric matrices have orthogonal eigenvectors for distinct eigenvalues, so $\langle \mathbf{v}_1, \mathbf{v}_2\rangle = 0$ and
$$\|\mathbf{v}_1+\mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + 2\langle \mathbf{v}_1,\mathbf{v}_2\rangle + \|\mathbf{v}_2\|^2 = \|\mathbf{v}_1\|^2 + \|\mathbf{v}_2\|^2.$$

(c) False. For example $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ is orthogonal but not symmetric, hence not orthogonally diagonalizable (its eigenvalues are $\pm i$).

(d) True. If $A = PDP^T$ with $P$ orthogonal and $D$ diagonal, then $A$ invertible means all diagonal entries of $D$ are nonzero, and $A^{-1} = PD^{-1}P^T$, which is an orthogonal diagonalization.

(e) True. As shown earlier, $A\mathbf{x} = \lambda\mathbf{x}$ and $\|A\mathbf{x}\| = \|\mathbf{x}\|$ give $|\lambda| = 1$.

(f) True. This is exactly Theorem 7.2.1: orthogonally diagonalizable means $A$ has an orthonormal set of $n$ eigenvectors.

(g) True. An orthogonally diagonalizable matrix is symmetric, and symmetric real matrices have real eigenvalues (Theorem 7.2.2(a)).
