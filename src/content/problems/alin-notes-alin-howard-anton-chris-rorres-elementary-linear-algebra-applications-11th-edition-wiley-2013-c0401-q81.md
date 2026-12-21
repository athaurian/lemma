---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q81.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

24. The sets $S = \{1, x\}$ and $S' = \left\{\frac{1}{\sqrt{2}}(1 + x), \frac{1}{\sqrt{2}}(1 - x)\right\}$ are orthonormal bases for $P_1$ with respect to the standard inner product. Find the transition matrix $P$ from $S$ to $S'$, and verify that the conclusion of Theorem 7.1.5 holds for $P$.

## Hint

The columns of the transition matrix from $S$ to $S'$ are the coordinate vectors of the $S'$ vectors relative to $S$.

## Solution

Since $\frac{1}{\sqrt{2}}(1+x) = \frac{1}{\sqrt{2}}\cdot 1 + \frac{1}{\sqrt{2}}\cdot x$ and $\frac{1}{\sqrt{2}}(1-x) = \frac{1}{\sqrt{2}}\cdot 1 - \frac{1}{\sqrt{2}}\cdot x$,
$$P = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}.$$
Then $P^TP = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, so $P$ is orthogonal, which confirms Theorem 7.1.5: the transition matrix between two orthonormal bases is orthogonal.
