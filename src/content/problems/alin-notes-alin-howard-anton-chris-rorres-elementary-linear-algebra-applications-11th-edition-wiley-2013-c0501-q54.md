---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the given $PLU$-decomposition of $A$ to solve the linear system $A\mathbf{x} = \mathbf{b}$ by rewriting it as $P^{-1}A\mathbf{x} = P^{-1}\mathbf{b}$ and solving this system by $LU$-decomposition.
$$\mathbf{b} = \begin{bmatrix} 2 \\ 1 \\ 5 \end{bmatrix}, \qquad A = \begin{bmatrix} 0 & 1 & 4 \\ 1 & 2 & 2 \\ 3 & 1 & 3 \end{bmatrix},$$
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & -5 & 17 \end{bmatrix}\begin{bmatrix} 1 & 2 & 2 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix} = PLU$$

## Hint

Multiply by $P^{-1} = P$, then solve $L\mathbf{y} = P\mathbf{b}$ and $U\mathbf{x} = \mathbf{y}$.

## Solution

Since $P$ is a permutation matrix, $P^{-1} = P$ and
$$P^{-1}\mathbf{b} = \begin{bmatrix} 1 \\ 2 \\ 5 \end{bmatrix}.$$
Solve $L\mathbf{y} = P^{-1}\mathbf{b}$:
$$y_1 = 1, \qquad y_2 = 2, \qquad 3y_1 - 5y_2 + 17y_3 = 5 \Rightarrow y_3 = \frac{12}{17}.$$
Solve $U\mathbf{x} = \mathbf{y}$:
$$x_3 = \frac{12}{17}, \qquad x_2 = 2 - 4x_3 = -\frac{14}{17}, \qquad x_1 = 1 - 2x_2 - 2x_3 = \frac{21}{17}.$$
Hence $\mathbf{x} = \left(\frac{21}{17}, -\frac{14}{17}, \frac{12}{17}\right)$.
