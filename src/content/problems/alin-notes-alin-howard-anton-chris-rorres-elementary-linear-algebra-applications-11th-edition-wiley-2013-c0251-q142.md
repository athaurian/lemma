---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 142
question_label: "4.10 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

(a) If $T_A$ and $T_B$ are matrix operators on $\mathbb{R}^n$, then $T_A(T_B(\mathbf{x})) = T_B(T_A(\mathbf{x}))$ for every vector $\mathbf{x}$ in $\mathbb{R}^n$.

(b) If $T_1$ and $T_2$ are matrix operators on $\mathbb{R}^n$, then $[T_2 \circ T_1] = [T_2][T_1]$.

(c) A composition of two rotation operators about the origin of $\mathbb{R}^2$ is another rotation about the origin.

(d) A composition of two reflection operators in $\mathbb{R}^2$ is another reflection operator.

(e) The kernel of a matrix transformation $T_A: \mathbb{R}^n \to \mathbb{R}^m$ is the same as the null space of $A$.

(f) If there is a nonzero vector in the kernel of the matrix operator $T_A: \mathbb{R}^n \to \mathbb{R}^n$, then this operator is not one-to-one.

(g) If $A$ is an $n \times n$ matrix and if the linear system $A\mathbf{x} = \mathbf{0}$ has a nontrivial solution, then the range of the matrix operator is not $\mathbb{R}^n$.

## Hint

For false statements give a counterexample. For true statements use the composition formula and the definitions of kernel and null space.

## Solution

**(a) False.** Matrix multiplication is not commutative in general. For $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$, $AB = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ while $BA = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.

**(b) True.** This is the composition formula $T_B \circ T_A = T_{BA}$, read with $T_1 = T_A$, $T_2 = T_B$: $[T_2 \circ T_1] = [T_2][T_1]$.

**(c) True.** $R_\alpha R_\beta = R_{\alpha + \beta}$, again a rotation about the origin.

**(d) False.** For example, the reflection about the $x$-axis followed by the reflection about the $y$-axis is $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$, a rotation by $180^{\circ}$, not a reflection.

**(e) True.** Both are the set of $\mathbf{x}$ with $A\mathbf{x} = \mathbf{0}$.

**(f) True.** A one-to-one transformation has kernel $\{\mathbf{0}\}$.

**(g) True.** A nontrivial null space means $\operatorname{nullity}(A) > 0$, hence $\operatorname{rank}(A) < n$ and the range, which is the column space, is a proper subspace of $\mathbb{R}^n$.
