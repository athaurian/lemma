---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q174.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal with respect to the standard inner product on $M_{22}$ (see Example 6 of Section 6.1).

(a) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & \frac{2}{3} \\ \frac{1}{3} & -\frac{2}{3} \end{bmatrix}, \begin{bmatrix} 0 & \frac{2}{3} \\ -\frac{2}{3} & \frac{1}{3} \end{bmatrix}, \begin{bmatrix} 0 & \frac{1}{3} \\ \frac{2}{3} & \frac{2}{3} \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}$

## Hint

The standard inner product on $M_{22}$ is $\langle U, V\rangle = \operatorname{tr}(U^{T}V)$, the sum of the products of corresponding entries. Compute all six pairwise inner products in each part.

## Solution

(a) Every pair of matrices has inner product $0$, for example
$$\left\langle\begin{bmatrix} 0 & \frac{2}{3} \\ \frac{1}{3} & -\frac{2}{3} \end{bmatrix}, \begin{bmatrix} 0 & \frac{2}{3} \\ -\frac{2}{3} & \frac{1}{3} \end{bmatrix}\right\rangle = \frac{4}{9} - \frac{2}{9} - \frac{2}{9} = 0.$$
The set is orthogonal. Each matrix also has norm $\sqrt{1} = 1$ in the first case and $\sqrt{\frac{4+1+4}{9}} = 1$ in the others, so the set is orthonormal.

(b) Every pair of matrices has inner product $0$, for example
$$\left\langle\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}\right\rangle = 1 \cdot 1 + 1 \cdot (-1) = 0.$$
The set is orthogonal. The first two matrices have norm $1$, but the last two have norm $\sqrt{2}$, so the set is not orthonormal.
