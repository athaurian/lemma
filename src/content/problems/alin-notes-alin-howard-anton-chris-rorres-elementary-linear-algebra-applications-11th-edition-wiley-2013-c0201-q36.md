---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 36
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q36.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 200)"
rubric_files: []
has_diagram: false
---

## Problem

Use Theorem 4.2.1 to determine which of the following are subspaces of $M_{nn}$.

(a) The set of all diagonal $n \times n$ matrices.

(b) The set of all $n \times n$ matrices $A$ such that $\det(A) = 0$.

(c) The set of all $n \times n$ matrices $A$ such that $\operatorname{tr}(A) = 0$.

(d) The set of all symmetric $n \times n$ matrices.

(e) The set of all $n \times n$ matrices $A$ such that $A^T = -A$.

(f) The set of all $n \times n$ matrices $A$ for which $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.

(g) The set of all $n \times n$ matrices $A$ such that $AB = BA$ for some fixed $n \times n$ matrix $B$.

## Hint

For each candidate, test closure. A single counterexample rules a set out.

## Solution

(a) Subspace. The sum of diagonal matrices is diagonal, and so is a scalar multiple.

(b) Not a subspace. With $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ both singular, $A + B = I_2$ is invertible, so $\det(A + B) = 1 \neq 0$.

(c) Subspace. $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B) = 0$ and $\operatorname{tr}(kA) = k\operatorname{tr}(A) = 0$.

(d) Subspace. $(A + B)^T = A^T + B^T = A + B$ and $(kA)^T = kA^T = kA$.

(e) Subspace. $(A + B)^T = -(A + B)$ and $(kA)^T = -kA$.

(f) Not a subspace. The set consists of the invertible matrices. It is not closed under addition, since $I_n + (-I_n) = 0$ is not invertible, and not closed under scalar multiplication, since $0 \cdot I_n = 0$.

(g) Subspace. If $A_1B = BA_1$ and $A_2B = BA_2$, then $(A_1 + A_2)B = B(A_1 + A_2)$ and $(kA_1)B = B(kA_1)$.
