---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q127.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : M_{22} \to P_1$ and $T_2 : P_1 \to \mathbb{R}^3$ be the linear transformations given by
$$T_1\begin{pmatrix} a & b \\ c & d \end{pmatrix} = (a + b) + (c + d)x \quad \text{and} \quad T_2(a + bx) = (a, b, a).$$

(a) Find the formula for $T_2 \circ T_1$.

(b) Show that $T_2 \circ T_1$ is not one-to-one by finding distinct $2 \times 2$ matrices $A$ and $B$ such that $(T_2 \circ T_1)(A) = (T_2 \circ T_1)(B)$.

(c) Show that $T_2 \circ T_1$ is not onto by finding a vector $(a, b, c)$ in $\mathbb{R}^3$ that is not in the range of $T_2 \circ T_1$.

## Hint

Compose the two formulas in (a). For (b) look for a nonzero matrix in the kernel, and for (c) compare the first and third components of the output.

## Solution

(a) $(T_2 \circ T_1)\begin{pmatrix} a & b \\ c & d \end{pmatrix} = T_2((a + b) + (c + d)x) = (a + b, c + d, a + b)$.

(b) Take $A = \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. They are distinct, yet
$$(T_2 \circ T_1)(A) = (0, 0, 0) = (T_2 \circ T_1)(B).$$

(c) Every vector in the range has the form $(s, t, s)$, so its first and third components are equal. The vector $(1, 0, 0)$ has $1 \ne 0$ in those positions and is therefore not in the range.
