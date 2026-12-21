---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 10
question_label: "10"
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

If $(x_0,y_0)$ is a point in $S$ and $(x_n,y_n)$ is its $n$th iterate under Arnold's cat map, show that
$$\begin{bmatrix} x_n \\ y_n \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{n}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix} \bmod 1.$$
This result implies that the modular arithmetic need only be performed once rather than after each iteration.

## Hint

Prove by induction that reducing modulo 1 after each step gives the same result as reducing only at the end. The key point is that the matrix has integer entries.

## Solution

Let $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$ and write $\Gamma(\mathbf{x})=C\mathbf{x} \bmod 1$. We prove $\Gamma^{n}(\mathbf{x})=C^{n}\mathbf{x} \bmod 1$ for all $n\ge 0$ by induction.

For $n=0$ it is trivial. Assume it holds for $n$. Then
$$\Gamma^{n+1}(\mathbf{x})=\Gamma(C^{n}\mathbf{x} \bmod 1)=C(C^{n}\mathbf{x} \bmod 1) \bmod 1.$$
Write $C^{n}\mathbf{x} \bmod 1=C^{n}\mathbf{x}-\mathbf{k}$ with $\mathbf{k}\in\mathbb{Z}^{2}$. Since $C$ has integer entries, $C\mathbf{k}\in\mathbb{Z}^{2}$, and therefore
$$C(C^{n}\mathbf{x}-\mathbf{k}) \bmod 1=C^{n+1}\mathbf{x}-C\mathbf{k} \bmod 1=C^{n+1}\mathbf{x} \bmod 1.$$
This completes the induction. The identity means we may compute $C^{n}\mathbf{x}$ first and reduce modulo 1 only once, instead of reducing after each of the $n$ iterations.
