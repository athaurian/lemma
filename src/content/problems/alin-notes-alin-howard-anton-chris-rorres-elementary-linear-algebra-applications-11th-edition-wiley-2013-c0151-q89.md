---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

17. $\mathbf{u} = (3, 1, -7)$, $\mathbf{a} = (1, 0, 5)$

## Hint

Use the projection formula and check that the orthogonal component has zero dot product with $\mathbf{a}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 3 - 35 = -32$ and $\mathbf{a}\cdot\mathbf{a} = 26$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = -\tfrac{16}{13}(1, 0, 5) = \left(-\tfrac{16}{13}, 0, -\tfrac{80}{13}\right).$$

Orthogonal component: $\left(3 + \tfrac{16}{13}, 1, -7 + \tfrac{80}{13}\right) = \left(\tfrac{55}{13}, 1, -\tfrac{11}{13}\right)$.
