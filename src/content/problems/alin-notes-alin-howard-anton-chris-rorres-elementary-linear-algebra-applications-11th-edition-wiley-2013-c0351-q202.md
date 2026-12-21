---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q202.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^{3}$ have the Euclidean inner product. Find an orthonormal basis for the subspace spanned by $(0, 1, 2)$, $(-1, 0, 1)$, $(-1, 1, 3)$.

## Hint

The third vector is the sum of the first two, so the subspace is two-dimensional. Apply Gram-Schmidt to the first two vectors and normalize.

## Solution

Since $(-1, 1, 3) = (0, 1, 2) + (-1, 0, 1)$, the subspace is spanned by $(0, 1, 2)$ and $(-1, 0, 1)$.

Step 1. $\mathbf{v}_{1} = (0, 1, 2)$, with $\|\mathbf{v}_{1}\|^{2} = 5$.

Step 2. $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = 0 + 0 + 2 = 2$, so
$$\mathbf{v}_{2} = (-1, 0, 1) - \frac{2}{5}(0, 1, 2) = \left(-1, -\frac{2}{5}, \frac{1}{5}\right),$$
with $\|\mathbf{v}_{2}\|^{2} = 1 + \frac{4}{25} + \frac{1}{25} = \frac{6}{5}$.

Normalizing gives the orthonormal basis
$$\mathbf{q}_{1} = \left(0, \frac{1}{\sqrt{5}}, \frac{2}{\sqrt{5}}\right), \qquad \mathbf{q}_{2} = \left(-\frac{5}{\sqrt{30}}, -\frac{2}{\sqrt{30}}, \frac{1}{\sqrt{30}}\right).$$
