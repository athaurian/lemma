---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q207.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^{3}$ have the inner product
$$\langle\mathbf{u}, \mathbf{v}\rangle = u_{1}v_{1} + 2u_{2}v_{2} + 3u_{3}v_{3}.$$
Use the Gram-Schmidt process to transform $\mathbf{u}_{1} = (1, 1, 1)$, $\mathbf{u}_{2} = (1, 1, 0)$, $\mathbf{u}_{3} = (1, 0, 0)$ into an orthonormal basis.

## Hint

Run Gram-Schmidt exactly as in the Euclidean case, but compute every inner product and norm with the weighted formula $\langle\mathbf{u}, \mathbf{v}\rangle = u_{1}v_{1} + 2u_{2}v_{2} + 3u_{3}v_{3}$.

## Solution

Write $\langle\mathbf{u}, \mathbf{v}\rangle = u_{1}v_{1} + 2u_{2}v_{2} + 3u_{3}v_{3}$.

Step 1. $\mathbf{v}_{1} = (1, 1, 1)$, with $\langle\mathbf{v}_{1}, \mathbf{v}_{1}\rangle = 1 + 2 + 3 = 6$.

Step 2. $\langle\mathbf{u}_{2}, \mathbf{v}_{1}\rangle = 1 + 2 + 0 = 3$, so
$$\mathbf{v}_{2} = (1, 1, 0) - \frac{3}{6}(1, 1, 1) = \left(\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}\right),$$
with $\langle\mathbf{v}_{2}, \mathbf{v}_{2}\rangle = \frac{1}{4} + \frac{1}{2} + \frac{3}{4} = \frac{3}{2}$.

Step 3. Here $\langle\mathbf{u}_{3}, \mathbf{v}_{1}\rangle = 1$ and $\langle\mathbf{u}_{3}, \mathbf{v}_{2}\rangle = \frac{1}{2}$, so
$$\mathbf{v}_{3} = (1, 0, 0) - \frac{1}{6}(1, 1, 1) - \frac{1}{3}\left(\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}\right) = \left(\frac{2}{3}, -\frac{1}{3}, 0\right),$$
with $\langle\mathbf{v}_{3}, \mathbf{v}_{3}\rangle = \frac{4}{9} + \frac{2}{9} = \frac{2}{3}$.

Normalizing with respect to this inner product gives
$$\mathbf{e}_{1} = \frac{1}{\sqrt{6}}(1, 1, 1), \qquad \mathbf{e}_{2} = \frac{1}{\sqrt{6}}(1, 1, -1), \qquad \mathbf{e}_{3} = \frac{1}{\sqrt{6}}(2, -1, 0).$$
