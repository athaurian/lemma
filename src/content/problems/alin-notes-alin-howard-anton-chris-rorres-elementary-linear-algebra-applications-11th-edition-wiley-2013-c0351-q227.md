---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q227"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 57
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q227.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Use the Gram-Schmidt process to find an orthonormal basis relative to the Euclidean inner product for the column space of
$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 2 & -1 & 1 & 1 \end{bmatrix}$$
(b) Use the method of Example 9 to find a $QR$-decomposition of $A$.

## Hint

For (a), orthogonalize the four columns in order and normalize each result. For (b), form $Q$ from the orthonormal columns and take $R = Q^{T}A$.

## Solution

(a) The column vectors are $\mathbf{c}_{1} = (1, 1, 0, 2)$, $\mathbf{c}_{2} = (1, 0, 1, -1)$, $\mathbf{c}_{3} = (1, 0, 0, 1)$, $\mathbf{c}_{4} = (1, 1, 2, 1)$.

Step 1. $\mathbf{v}_{1} = (1, 1, 0, 2)$, with $\|\mathbf{v}_{1}\|^{2} = 6$.

Step 2. $\mathbf{c}_{2} \cdot \mathbf{v}_{1} = -1$, so $\mathbf{v}_{2} = \left(\frac{7}{6}, \frac{1}{6}, 1, -\frac{2}{3}\right)$, with $\|\mathbf{v}_{2}\|^{2} = \frac{17}{6}$.

Step 3. $\mathbf{c}_{3} \cdot \mathbf{v}_{1} = 3$ and $\mathbf{c}_{3} \cdot \mathbf{v}_{2} = \frac{1}{2}$, so $\mathbf{v}_{3} = \left(\frac{5}{17}, -\frac{9}{17}, -\frac{3}{17}, \frac{2}{17}\right)$, with $\|\mathbf{v}_{3}\|^{2} = \frac{7}{17}$.

Step 4. $\mathbf{c}_{4} \cdot \mathbf{v}_{1} = 4$, $\mathbf{c}_{4} \cdot \mathbf{v}_{2} = \frac{8}{3}$, and $\mathbf{c}_{4} \cdot \mathbf{v}_{3} = -\frac{8}{17}$, so $\mathbf{v}_{4} = \left(-\frac{3}{7}, -\frac{3}{7}, \frac{6}{7}, \frac{3}{7}\right)$, with $\|\mathbf{v}_{4}\|^{2} = \frac{9}{7}$.

Normalizing gives the orthonormal basis $\mathbf{q}_{1}, \mathbf{q}_{2}, \mathbf{q}_{3}, \mathbf{q}_{4}$ equal to
$$\frac{(1, 1, 0, 2)}{\sqrt{6}}, \quad \frac{(7, 1, 6, -4)}{\sqrt{102}}, \quad \frac{(5, -9, -3, 2)}{\sqrt{119}}, \quad \frac{(-1, -1, 2, 1)}{\sqrt{7}}.$$

(b) With $Q = \begin{bmatrix} \mathbf{q}_{1} & \mathbf{q}_{2} & \mathbf{q}_{3} & \mathbf{q}_{4} \end{bmatrix}$,
$$R = Q^{T}A = \begin{bmatrix} \sqrt{6} & -\frac{\sqrt{6}}{6} & \frac{\sqrt{6}}{2} & \frac{2\sqrt{6}}{3} \\ 0 & \frac{\sqrt{102}}{6} & \frac{\sqrt{102}}{34} & \frac{8\sqrt{102}}{51} \\ 0 & 0 & \frac{\sqrt{119}}{17} & -\frac{8\sqrt{119}}{119} \\ 0 & 0 & 0 & \frac{3\sqrt{7}}{7} \end{bmatrix},$$
and $A = QR$.
