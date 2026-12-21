---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q206.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^{4}$ have the Euclidean inner product. Express the vector $\mathbf{w} = (-1, 2, 6, 0)$ in the form $\mathbf{w} = \mathbf{w}_{1} + \mathbf{w}_{2}$, where $\mathbf{w}_{1}$ is in the space $W$ spanned by $\mathbf{u}_{1} = (-1, 0, 1, 2)$ and $\mathbf{u}_{2} = (0, 1, 0, 1)$, and $\mathbf{w}_{2}$ is orthogonal to $W$.

## Hint

Orthogonalize $\mathbf{u}_{1}$ and $\mathbf{u}_{2}$, then compute $\mathbf{w}_{1} = \operatorname{proj}_{W}\mathbf{w}$ with Theorem 6.3.4(a) and $\mathbf{w}_{2} = \mathbf{w} - \mathbf{w}_{1}$.

## Solution

Orthogonalize the spanning set. With $\mathbf{v}_{1} = \mathbf{u}_{1} = (-1, 0, 1, 2)$ and $\|\mathbf{v}_{1}\|^{2} = 6$,
$$\mathbf{v}_{2} = \mathbf{u}_{2} - \frac{\mathbf{u}_{2} \cdot \mathbf{v}_{1}}{6}\mathbf{v}_{1} = (0, 1, 0, 1) - \frac{2}{6}(-1, 0, 1, 2) = \left(\frac{1}{3}, 1, -\frac{1}{3}, \frac{1}{3}\right),$$
with $\|\mathbf{v}_{2}\|^{2} = \frac{1}{9} + 1 + \frac{1}{9} + \frac{1}{9} = \frac{4}{3}$. Since $\mathbf{w} \cdot \mathbf{v}_{1} = 1 + 0 + 6 + 0 = 7$ and $\mathbf{w} \cdot \mathbf{v}_{2} = -\frac{1}{3} + 2 - 2 + 0 = -\frac{1}{3}$,
$$\mathbf{w}_{1} = \frac{7}{6}(-1, 0, 1, 2) - \frac{1}{4}\left(\frac{1}{3}, 1, -\frac{1}{3}, \frac{1}{3}\right) = \left(-\frac{5}{4}, -\frac{1}{4}, \frac{5}{4}, \frac{9}{4}\right).$$
Then
$$\mathbf{w}_{2} = \mathbf{w} - \mathbf{w}_{1} = \left(\frac{1}{4}, \frac{9}{4}, \frac{19}{4}, -\frac{9}{4}\right).$$
Check: $\mathbf{w}_{2} \cdot \mathbf{u}_{1} = -\frac{1}{4} + 0 + \frac{19}{4} - \frac{18}{4} = 0$ and $\mathbf{w}_{2} \cdot \mathbf{u}_{2} = \frac{9}{4} - \frac{9}{4} = 0$, so $\mathbf{w}_{2}$ is orthogonal to $W$.
