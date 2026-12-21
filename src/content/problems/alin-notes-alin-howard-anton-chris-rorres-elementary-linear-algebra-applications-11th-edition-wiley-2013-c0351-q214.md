---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q214"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q214.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Find an orthogonal basis for the column space of the matrix
$$A = \begin{bmatrix} 6 & 1 & -5 \\ 2 & 1 & 1 \\ -2 & -2 & 5 \\ 6 & 8 & -7 \end{bmatrix}$$

## Hint

Apply the Gram-Schmidt process to the three column vectors of $A$ with the Euclidean inner product.

## Solution

Let $\mathbf{c}_{1} = (6, 2, -2, 6)$, $\mathbf{c}_{2} = (1, 1, -2, 8)$, and $\mathbf{c}_{3} = (-5, 1, 5, -7)$ be the column vectors of $A$.

Step 1. $\mathbf{v}_{1} = \mathbf{c}_{1} = (6, 2, -2, 6)$, with $\|\mathbf{v}_{1}\|^{2} = 36 + 4 + 4 + 36 = 80$.

Step 2. $\mathbf{c}_{2} \cdot \mathbf{v}_{1} = 6 + 2 + 4 + 48 = 60$, so
$$\mathbf{v}_{2} = \mathbf{c}_{2} - \frac{60}{80}\mathbf{v}_{1} = \left(-\frac{7}{2}, -\frac{1}{2}, -\frac{1}{2}, \frac{7}{2}\right),$$
with $\|\mathbf{v}_{2}\|^{2} = 25$.

Step 3. Here $\mathbf{c}_{3} \cdot \mathbf{v}_{1} = -30 + 2 - 10 - 42 = -80$ and $\mathbf{c}_{3} \cdot \mathbf{v}_{2} = \frac{35}{2} - \frac{1}{2} - \frac{5}{2} - \frac{49}{2} = -10$, so
$$\mathbf{v}_{3} = \mathbf{c}_{3} + \mathbf{v}_{1} + \frac{2}{5}\mathbf{v}_{2} = \left(-\frac{2}{5}, \frac{14}{5}, \frac{14}{5}, \frac{2}{5}\right),$$
with $\|\mathbf{v}_{3}\|^{2} = 16$.

Rescaling the vectors gives the orthogonal basis
$$\left\{(3, 1, -1, 3), (7, 1, 1, -7), (-1, 7, 7, 1)\right\},$$
where the first vector is $\frac{1}{2}\mathbf{v}_{1}$, the second is $-\frac{1}{2}\mathbf{v}_{2}$, and the third is $\frac{5}{2}\mathbf{v}_{3}$.
