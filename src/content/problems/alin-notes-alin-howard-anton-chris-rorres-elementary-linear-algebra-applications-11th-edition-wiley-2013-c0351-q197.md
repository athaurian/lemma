---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q197.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, let $R^{2}$ have the Euclidean inner product and use the Gram-Schmidt process to transform the basis $\{\mathbf{u}_{1}, \mathbf{u}_{2}\}$ into an orthonormal basis. Draw both sets of basis vectors in the $xy$-plane.

**27.** $\mathbf{u}_{1} = (1, -3)$, $\mathbf{u}_{2} = (2, 2)$

## Hint

Set $\mathbf{v}_{1} = \mathbf{u}_{1}$ and $\mathbf{v}_{2} = \mathbf{u}_{2} - \frac{\mathbf{u}_{2} \cdot \mathbf{v}_{1}}{\mathbf{v}_{1} \cdot \mathbf{v}_{1}}\mathbf{v}_{1}$, then normalize both vectors.

## Solution

Step 1. $\mathbf{v}_{1} = \mathbf{u}_{1} = (1, -3)$, with $\|\mathbf{v}_{1}\|^{2} = 10$.

Step 2. Since $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = 2 - 6 = -4$,
$$\mathbf{v}_{2} = \mathbf{u}_{2} - \frac{-4}{10}\mathbf{v}_{1} = (2, 2) + \frac{2}{5}(1, -3) = \left(\frac{12}{5}, \frac{4}{5}\right),$$
with $\|\mathbf{v}_{2}\|^{2} = \frac{144}{25} + \frac{16}{25} = \frac{32}{5}$.

Normalizing gives the orthonormal basis
$$\mathbf{q}_{1} = \left(\frac{1}{\sqrt{10}}, -\frac{3}{\sqrt{10}}\right), \qquad \mathbf{q}_{2} = \left(\frac{3}{\sqrt{10}}, \frac{1}{\sqrt{10}}\right).$$
Indeed $\mathbf{q}_{1} \cdot \mathbf{q}_{2} = \frac{3}{10} - \frac{3}{10} = 0$ and both have norm $1$.

Drawing: $\mathbf{u}_{1}$ points right and steeply down (slope $-3$) and $\mathbf{u}_{2}$ points right and up (slope $1$). The vector $\mathbf{q}_{1}$ is the unit vector along $\mathbf{u}_{1}$, and $\mathbf{q}_{2}$ is perpendicular to it, pointing right and slightly up (slope $1/3$).
