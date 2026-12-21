---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that vectors in $R^3$ are denoted by $1 \times 3$ matrices, and define $T : R^3 \to R^3$ by
$$T([x_1\ x_2\ x_3]) = [x_1\ x_2\ x_3] \begin{bmatrix} -1 & 2 & 4 \\ 3 & 0 & 1 \\ 2 & 2 & 5 \end{bmatrix}.$$

(a) Find a basis for the kernel of $T$.

(b) Find a basis for the range of $T$.

## Hint

For row vectors, $T(\mathbf{x}) = \mathbf{x}A$. The kernel is the left null space of $A$ and the range is the row space of $A$.

## Solution

Let $A$ be the given matrix. Since $T(\mathbf{x}) = \mathbf{x}A$, $\mathbf{x}$ is in the kernel exactly when $\mathbf{x}A = \mathbf{0}$, so the kernel is the null space of $A^T$. Also, the range consists of all linear combinations of the rows of $A$, so it is the row space of $A$.

(a) Solving $A^T\mathbf{x}^T = \mathbf{0}$ gives $x_1 = -t$, $x_2 = -t$, $x_3 = t$. A basis for the kernel is
$$\{(-1, -1, 1)\}.$$

(b) The rows $(-1, 2, 4)$ and $(3, 0, 1)$ are independent and span the row space (its dimension is 2). A basis for the range is
$$\{(-1, 2, 4), (3, 0, 1)\}.$$
