---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q106.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

34. Is it possible to have $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{u}}\mathbf{a}$? Explain.

## Hint

Write both projections out and compare; consider the case $\mathbf{u}\cdot\mathbf{a} = 0$ separately.

## Solution

Yes, in two situations.

If $\mathbf{u}\cdot\mathbf{a} = 0$, then both projections are the zero vector, so they are equal.

If $\mathbf{u}\cdot\mathbf{a} \ne 0$, equality requires

$$\frac{\mathbf{u}\cdot\mathbf{a}}{\mathbf{a}\cdot\mathbf{a}}\,\mathbf{a} = \frac{\mathbf{u}\cdot\mathbf{a}}{\mathbf{u}\cdot\mathbf{u}}\,\mathbf{u},$$

which (dividing by the nonzero scalar $\mathbf{u}\cdot\mathbf{a}$) forces $\mathbf{a}$ and $\mathbf{u}$ to be parallel, say $\mathbf{a} = \lambda\mathbf{u}$. Substituting gives $\lambda = 1$, so $\mathbf{a} = \mathbf{u}$.

Thus $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{u}}\mathbf{a}$ exactly when $\mathbf{u}\cdot\mathbf{a} = 0$ or $\mathbf{u} = \mathbf{a}$. For example, $\mathbf{u} = (1, 0)$ and $\mathbf{a} = (0, 1)$ give $\mathbf{0} = \mathbf{0}$.
