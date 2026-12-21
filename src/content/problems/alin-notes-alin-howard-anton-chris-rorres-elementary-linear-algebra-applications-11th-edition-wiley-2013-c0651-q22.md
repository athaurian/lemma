---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files: []
---

## Problem

Show that the inverse of Arnold's cat map is given by
$$\Gamma^{-1}(x,y)=(2x-y,\,-x+y) \bmod 1.$$

## Hint

Invert the matrix $\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$ and reduce the result modulo 1.

## Solution

Let $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$, so $\Gamma(\mathbf{x})=C\mathbf{x} \bmod 1$. Since $\det C=1$,
$$C^{-1}=\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}.$$
For $\mathbf{x}\in S$, the inverse of $\Gamma$ is $\Gamma^{-1}(\mathbf{x})=C^{-1}\mathbf{x} \bmod 1$, that is
$$\Gamma^{-1}(x,y)=(2x-y,\,-x+y) \bmod 1.$$
Indeed, $\Gamma^{-1}(\Gamma(x,y))=C^{-1}C(x,y) \bmod 1=(x,y) \bmod 1=(x,y)$ for $(x,y)\in S$, and similarly $\Gamma(\Gamma^{-1}(x,y))=(x,y)$.
