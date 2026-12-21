---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 43
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Express the vector $\mathbf{u} = (2, 3, 1, 2)$ in the form $\mathbf{u} = \mathbf{w}_1 + \mathbf{w}_2$, where $\mathbf{w}_1$ is a scalar multiple of $\mathbf{a} = (-1, 0, 2, 1)$ and $\mathbf{w}_2$ is orthogonal to $\mathbf{a}$.

## Hint

Take $\mathbf{w}_1 = \operatorname{proj}_{\mathbf{a}}\mathbf{u}$ and $\mathbf{w}_2 = \mathbf{u} - \mathbf{w}_1$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = -2 + 0 + 2 + 2 = 2$ and $\mathbf{a}\cdot\mathbf{a} = 1 + 0 + 4 + 1 = 6$, so

$$\mathbf{w}_1 = \frac{2}{6}(-1, 0, 2, 1) = \left(-\tfrac{1}{3}, 0, \tfrac{2}{3}, \tfrac{1}{3}\right), \qquad \mathbf{w}_2 = \mathbf{u} - \mathbf{w}_1 = \left(\tfrac{7}{3}, 3, \tfrac{1}{3}, \tfrac{5}{3}\right).$$

Check: $\mathbf{w}_2\cdot\mathbf{a} = -\tfrac{7}{3} + 0 + \tfrac{2}{3} + \tfrac{5}{3} = 0$.
