---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 34
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : R^3 \to R^3$ be the linear transformation whose standard matrix is the matrix $A$ in Exercise T1. Find a basis $S$ for $R^3$ for which $[T]_S$ is diagonal.

## Hint

Find a basis of $R^3$ made of eigenvectors of $A$. The eigenvalues are $7$ and $2$.

## Solution

For
$$A = \begin{bmatrix} -13 & -60 & -60 \\ 10 & 42 & 40 \\ -5 & -20 & -18 \end{bmatrix}$$
the eigenspaces are
$$E_7 = \operatorname{span}\{(3, -2, 1)\}, \qquad E_2 = \operatorname{span}\{(-4, 1, 0), (-4, 0, 1)\}.$$
So take
$$S = \{(3, -2, 1), (-4, 1, 0), (-4, 0, 1)\}.$$
These three vectors are linearly independent, hence a basis of $R^3$, and
$$[T]_S = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$
