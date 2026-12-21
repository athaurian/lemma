---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q55.py"
audit_notes:
  - "The printed factors of the PLU-decomposition do not multiply to the printed A (the middle and last factors appear to be interchanged). The solution uses the correct factorization P A = L U."
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the given $PLU$-decomposition of $A$ to solve the linear system $A\mathbf{x} = \mathbf{b}$ by rewriting it as $P^{-1}A\mathbf{x} = P^{-1}\mathbf{b}$ and solving this system by $LU$-decomposition.
$$\mathbf{b} = \begin{bmatrix} 3 \\ 0 \\ 6 \end{bmatrix}, \qquad A = \begin{bmatrix} 4 & 1 & 2 \\ 0 & 2 & 1 \\ 8 & 1 & 8 \end{bmatrix},$$
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 1 & 2 \\ 0 & -1 & 4 \\ 0 & 0 & 9 \end{bmatrix}\begin{bmatrix} 1 & \frac{1}{4} & \frac{1}{2} \\ 0 & 1 & -4 \\ 0 & 0 & 1 \end{bmatrix} = PLU$$

## Hint

Multiplying the printed factors does not reproduce $A$. Reduce $PA$ yourself to get $PA = LU$ with $L$ unit lower triangular.

## Solution

The printed product is
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 1 & 2 \\ 0 & -1 & 4 \\ 0 & 0 & 9 \end{bmatrix}\begin{bmatrix} 1 & \frac{1}{4} & \frac{1}{2} \\ 0 & 1 & -4 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 2 & 0 \\ 0 & 0 & 9 \\ 0 & -1 & 8 \end{bmatrix} \neq A,$$
so the decomposition as printed is inconsistent. Reducing $PA$ directly, with $P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$, gives
$$PA = \begin{bmatrix} 4 & 1 & 2 \\ 8 & 1 & 8 \\ 0 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & -2 & 1 \end{bmatrix}\begin{bmatrix} 4 & 1 & 2 \\ 0 & -1 & 4 \\ 0 & 0 & 9 \end{bmatrix}.$$
Now $P^{-1}\mathbf{b} = P\mathbf{b} = (3, 6, 0)^T$. Solve $L\mathbf{y} = P^{-1}\mathbf{b}$: $y_1 = 3$, $2y_1 + y_2 = 6 \Rightarrow y_2 = 0$, $-2y_2 + y_3 = 0 \Rightarrow y_3 = 0$.

Solve $U\mathbf{x} = \mathbf{y}$: $9x_3 = 0 \Rightarrow x_3 = 0$, $-x_2 + 4x_3 = 0 \Rightarrow x_2 = 0$, $4x_1 + x_2 + 2x_3 = 3 \Rightarrow x_1 = \frac{3}{4}$.

Hence $\mathbf{x} = \left(\frac{3}{4}, 0, 0\right)$. Direct substitution confirms $A\mathbf{x} = \mathbf{b}$.
