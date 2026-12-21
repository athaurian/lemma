---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q176.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, show that the column vectors of $A$ form an orthogonal basis for the column space of $A$ with respect to the Euclidean inner product, and then find an orthonormal basis for that column space.

**6.** $A = \begin{bmatrix} \frac{1}{5} & -\frac{1}{2} & \frac{1}{3} \\ \frac{1}{5} & \frac{1}{2} & \frac{1}{3} \\ \frac{1}{5} & 0 & -\frac{2}{3} \end{bmatrix}$

## Hint

Check that the three columns are mutually orthogonal, then divide each column by its norm. These columns are already unit vectors.

## Solution

The column vectors of $A$ are $\mathbf{c}_{1} = \left(\frac{1}{5}, \frac{1}{5}, \frac{1}{5}\right)$, $\mathbf{c}_{2} = \left(-\frac{1}{2}, \frac{1}{2}, 0\right)$, and $\mathbf{c}_{3} = \left(\frac{1}{3}, \frac{1}{3}, -\frac{2}{3}\right)$. Then
$$\mathbf{c}_{1} \cdot \mathbf{c}_{2} = -\frac{1}{10} + \frac{1}{10} + 0 = 0, \quad \mathbf{c}_{1} \cdot \mathbf{c}_{3} = \frac{1}{15} + \frac{1}{15} - \frac{2}{15} = 0, \quad \mathbf{c}_{2} \cdot \mathbf{c}_{3} = -\frac{1}{6} + \frac{1}{6} + 0 = 0,$$
so the columns form an orthogonal set. They are nonzero, hence linearly independent, and form an orthogonal basis for the column space.

The norms are
$$\|\mathbf{c}_{1}\| = \sqrt{\frac{3}{25}} = \frac{\sqrt{3}}{5}, \qquad \|\mathbf{c}_{2}\| = \sqrt{\frac{1}{2}} = \frac{1}{\sqrt{2}}, \qquad \|\mathbf{c}_{3}\| = \sqrt{\frac{6}{9}} = \frac{\sqrt{6}}{3}.$$
Normalizing gives the orthonormal basis
$$\left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right), \qquad \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right), \qquad \left(\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, -\frac{2}{\sqrt{6}}\right).$$
