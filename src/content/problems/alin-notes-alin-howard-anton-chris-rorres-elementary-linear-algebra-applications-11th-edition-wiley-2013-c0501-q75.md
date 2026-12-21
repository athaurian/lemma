---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q75.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, a matrix $A$ with a dominant eigenvalue and a sequence $\mathbf{x}_0, A\mathbf{x}_0, \dots, A^5\mathbf{x}_0$ are given. Use Formulas (9) and (10) to approximate the dominant eigenvalue and a corresponding eigenvector.
$$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}, \quad \mathbf{x}_0 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad A\mathbf{x}_0 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad A^2\mathbf{x}_0 = \begin{bmatrix} 4 \\ 5 \end{bmatrix},$$
$$A^3\mathbf{x}_0 = \begin{bmatrix} 14 \\ 13 \end{bmatrix}, \quad A^4\mathbf{x}_0 = \begin{bmatrix} 40 \\ 41 \end{bmatrix}, \quad A^5\mathbf{x}_0 = \begin{bmatrix} 122 \\ 121 \end{bmatrix}$$

## Hint

Formula (10) gives $\mathbf{x}_k = A^k\mathbf{x}_0/\max(A^k\mathbf{x}_0)$, and Formula (9) gives the Rayleigh quotient of $\mathbf{x}_k$.

## Solution

For $k = 5$, $\max(A^5\mathbf{x}_0) = 122$, so
$$\mathbf{x}_5 = \frac{1}{122}\begin{bmatrix} 122 \\ 121 \end{bmatrix} = \begin{bmatrix} 1 \\ 121/122 \end{bmatrix} \approx \begin{bmatrix} 1 \\ 0.9918 \end{bmatrix}.$$
Then
$$A\mathbf{x}_5 = \frac{1}{122}\begin{bmatrix} 364 \\ 365 \end{bmatrix},$$
and the Rayleigh quotient is
$$\lambda^{(5)} = \frac{(A\mathbf{x}_5) \cdot \mathbf{x}_5}{\mathbf{x}_5 \cdot \mathbf{x}_5} = \frac{122 \cdot 364 + 121 \cdot 365}{122^2 + 121^2} = \frac{88573}{29525} \approx 2.99993.$$

So the dominant eigenvalue is approximately $3$ and the corresponding eigenvector is approximately $(1, 1)$. The exact dominant pair is $\lambda = 3$, $\mathbf{x} = (1,1)$.
