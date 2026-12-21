---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q109.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, determine whether there exists a $3 \times 3$ symmetric matrix whose eigenvalues are $\lambda_1 = -1$, $\lambda_2 = 3$, $\lambda_3 = 7$ and for which the corresponding eigenvectors are as stated. If there is such a matrix, find it, and if there is none, explain why not.

19. $\mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}$, $\mathbf{x}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, $\mathbf{x}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$

## Hint

The eigenvectors are orthogonal, so normalize them and use $A = \lambda_1\mathbf{u}_1\mathbf{u}_1^T + \lambda_2\mathbf{u}_2\mathbf{u}_2^T + \lambda_3\mathbf{u}_3\mathbf{u}_3^T$.

## Solution

The three eigenvectors are mutually orthogonal, so such a matrix exists. Normalizing,
$$\mathbf{u}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \mathbf{u}_3 = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix},$$
and
$$A = -1\,\mathbf{u}_1\mathbf{u}_1^T + 3\,\mathbf{u}_2\mathbf{u}_2^T + 7\,\mathbf{u}_3\mathbf{u}_3^T = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 4 \\ 0 & 4 & 3 \end{bmatrix}.$$
Check: $A$ is symmetric with the stated eigenvalues and eigenvectors.
