---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q228"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 58
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q228.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Let $P_{4}$ have the evaluation inner product at the points $-2, -1, 0, 1, 2$. Find an orthogonal basis for $P_{4}$ relative to this inner product by applying the Gram-Schmidt process to the vectors
$$\mathbf{p}_{0} = 1, \quad \mathbf{p}_{1} = x, \quad \mathbf{p}_{2} = x^{2}, \quad \mathbf{p}_{3} = x^{3}, \quad \mathbf{p}_{4} = x^{4}$$

## Hint

Here $\langle p, q\rangle = p(-2)q(-2) + p(-1)q(-1) + p(0)q(0) + p(1)q(1) + p(2)q(2)$. Run Gram-Schmidt with this inner product, and expect the odd and even powers to separate.

## Solution

Write $\langle p, q\rangle = \sum_{k=-2}^{2} p(k)q(k)$. Each inner product below is a sum over the five points.

Step 0. $\mathbf{v}_{0} = 1$, with $\langle\mathbf{v}_{0}, \mathbf{v}_{0}\rangle = 5$.

Step 1. $\langle x, 1\rangle = -2 - 1 + 0 + 1 + 2 = 0$, so $\mathbf{v}_{1} = x$, with $\langle\mathbf{v}_{1}, \mathbf{v}_{1}\rangle = 4 + 1 + 0 + 1 + 4 = 10$.

Step 2. $\langle x^{2}, 1\rangle = 4 + 1 + 0 + 1 + 4 = 10$ and $\langle x^{2}, x\rangle = 0$, so
$$\mathbf{v}_{2} = x^{2} - \frac{10}{5} \cdot 1 = x^{2} - 2,$$
with $\langle\mathbf{v}_{2}, \mathbf{v}_{2}\rangle = 4 + 1 + 4 + 1 + 4 = 14$.

Step 3. $\langle x^{3}, 1\rangle = 0$, $\langle x^{3}, x\rangle = 16 + 1 + 0 + 1 + 16 = 34$, and $\langle x^{3}, x^{2} - 2\rangle = 0$, so
$$\mathbf{v}_{3} = x^{3} - \frac{34}{10}x = x^{3} - \frac{17}{5}x,$$
with $\langle\mathbf{v}_{3}, \mathbf{v}_{3}\rangle = \frac{72}{5}$.

Step 4. $\langle x^{4}, 1\rangle = 34$, $\langle x^{4}, x\rangle = 0$, $\langle x^{4}, x^{2} - 2\rangle = 130 - 68 = 62$, and $\langle x^{4}, x^{3} - \frac{17}{5}x\rangle = 0$, so
$$\mathbf{v}_{4} = x^{4} - \frac{34}{5} - \frac{62}{14}\left(x^{2} - 2\right) = x^{4} - \frac{31}{7}x^{2} + \frac{72}{35},$$
with $\langle\mathbf{v}_{4}, \mathbf{v}_{4}\rangle = \frac{288}{35}$.

An orthogonal basis is therefore
$$\left\{1, x, x^{2} - 2, x^{3} - \frac{17}{5}x, x^{4} - \frac{31}{7}x^{2} + \frac{72}{35}\right\}.$$
Clearing denominators in the last two vectors gives the equally valid basis $\{1, x, x^{2} - 2, 5x^{3} - 17x, 35x^{4} - 155x^{2} + 72\}$.
