---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q201.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^{4}$ have the Euclidean inner product. Use the Gram-Schmidt process to transform the basis $\{\mathbf{u}_{1}, \mathbf{u}_{2}, \mathbf{u}_{3}, \mathbf{u}_{4}\}$ into an orthonormal basis.
$$
\begin{aligned}
\mathbf{u}_{1} &= (0, 2, 1, 0), &\quad \mathbf{u}_{2} &= (1, -1, 0, 0), \\
\mathbf{u}_{3} &= (1, 2, 0, -1), &\quad \mathbf{u}_{4} &= (1, 0, 0, 1)
\end{aligned}
$$

## Hint

Build an orthogonal basis with $\mathbf{v}_{k} = \mathbf{u}_{k} - \sum_{j<k} \frac{\mathbf{u}_{k} \cdot \mathbf{v}_{j}}{\mathbf{v}_{j} \cdot \mathbf{v}_{j}}\mathbf{v}_{j}$, then normalize each $\mathbf{v}_{k}$.

## Solution

Step 1. $\mathbf{v}_{1} = (0, 2, 1, 0)$, with $\|\mathbf{v}_{1}\|^{2} = 5$.

Step 2. $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = -2$, so
$$\mathbf{v}_{2} = (1, -1, 0, 0) + \frac{2}{5}(0, 2, 1, 0) = \left(1, -\frac{1}{5}, \frac{2}{5}, 0\right),$$
with $\|\mathbf{v}_{2}\|^{2} = \frac{6}{5}$.

Step 3. Here $\mathbf{u}_{3} \cdot \mathbf{v}_{1} = 4$ and $\mathbf{u}_{3} \cdot \mathbf{v}_{2} = 1 - \frac{2}{5} + 0 + 0 = \frac{3}{5}$, so
$$\mathbf{v}_{3} = (1, 2, 0, -1) - \frac{4}{5}(0, 2, 1, 0) - \frac{1}{2}\left(1, -\frac{1}{5}, \frac{2}{5}, 0\right) = \left(\frac{1}{2}, \frac{1}{2}, -1, -1\right),$$
with $\|\mathbf{v}_{3}\|^{2} = \frac{5}{2}$.

Step 4. The necessary inner products are $\mathbf{u}_{4} \cdot \mathbf{v}_{1} = 0$, $\mathbf{u}_{4} \cdot \mathbf{v}_{2} = 1$, and $\mathbf{u}_{4} \cdot \mathbf{v}_{3} = -\frac{1}{2}$, so
$$\mathbf{v}_{4} = (1, 0, 0, 1) - \frac{5}{6}\left(1, -\frac{1}{5}, \frac{2}{5}, 0\right) + \frac{1}{5}\left(\frac{1}{2}, \frac{1}{2}, -1, -1\right) = \left(\frac{4}{15}, \frac{4}{15}, -\frac{8}{15}, \frac{4}{5}\right),$$
with $\|\mathbf{v}_{4}\|^{2} = \frac{16}{15}$.

Normalizing gives the orthonormal basis
$$
\begin{aligned}
\mathbf{q}_{1} &= \frac{1}{\sqrt{5}}(0, 2, 1, 0), \\
\mathbf{q}_{2} &= \frac{1}{\sqrt{30}}(5, -1, 2, 0), \\
\mathbf{q}_{3} &= \frac{1}{\sqrt{10}}(1, 1, -2, -2), \\
\mathbf{q}_{4} &= \frac{1}{\sqrt{15}}(1, 1, -2, 3).
\end{aligned}
$$
