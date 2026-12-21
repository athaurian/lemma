---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files: []
---

## Problem

Show that Arnold's cat map is one-to-one over the unit square $S$ and that its range is $S$.

## Hint

Use the inverse matrix $C^{-1}=\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}$, which is again an integer matrix.

## Solution

The cat map is $\Gamma(\mathbf{x})=C\mathbf{x} \bmod 1$ with $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$ acting on representatives in $S=[0,1)\times[0,1)$. Since $\det C=1$,
$$C^{-1}=\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix},$$
an integer matrix.

**One-to-one.** Suppose $\Gamma(\mathbf{x})=\Gamma(\mathbf{y})$, that is $C\mathbf{x}\equiv C\mathbf{y} \pmod 1$. Then $C(\mathbf{x}-\mathbf{y})\in\mathbb{Z}^{2}$, and multiplying by the integer matrix $C^{-1}$ gives $\mathbf{x}-\mathbf{y}=C^{-1}(\mathbb{Z}^{2})\subseteq\mathbb{Z}^{2}$, hence $\mathbf{x}\equiv\mathbf{y} \pmod 1$. With $\mathbf{x},\mathbf{y}\in S$ this gives $\mathbf{x}=\mathbf{y}$.

**Range.** Given $\mathbf{y}\in S$, set $\mathbf{x}=C^{-1}\mathbf{y} \bmod 1$, choosing the representative in $S$. Then $\Gamma(\mathbf{x})=C\mathbf{x} \bmod 1\equiv C C^{-1}\mathbf{y}=\mathbf{y} \pmod 1$, and both sides lie in $S$, so $\Gamma(\mathbf{x})=\mathbf{y}$. Hence the range is all of $S$.
