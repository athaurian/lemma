---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q125.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A : \mathbb{R}^3 \to \mathbb{R}^3$, $T_B : \mathbb{R}^3 \to \mathbb{R}^3$, and $T_C : \mathbb{R}^3 \to \mathbb{R}^3$ be the reflections about the $xy$-plane, the $xz$-plane, and the $yz$-plane, respectively. Verify Formula (9) for these linear operators.

## Hint

The standard matrices are $A = \operatorname{diag}(1,1,-1)$, $B = \operatorname{diag}(1,-1,1)$ and $C = \operatorname{diag}(-1,1,1)$. Each reflection is its own inverse. Formula (9) reads $(T_{CBA})^{-1} = T_A^{-1} \circ T_B^{-1} \circ T_C^{-1}$.

## Solution

The three reflections have matrices
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Each is diagonal with entries $\pm 1$, so $A^{-1} = A$, $B^{-1} = B$, $C^{-1} = C$.

On the left side, $CBA = \operatorname{diag}(-1,-1,-1) = -I$, so $(T_{CBA})^{-1}$ is given by $(-I)^{-1} = -I$.

On the right side, $T_A^{-1} \circ T_B^{-1} \circ T_C^{-1}$ has matrix $ABC = \operatorname{diag}(-1,-1,-1) = -I$.

Both sides equal the central inversion $T(x) = -x$, so Formula (9) holds.
