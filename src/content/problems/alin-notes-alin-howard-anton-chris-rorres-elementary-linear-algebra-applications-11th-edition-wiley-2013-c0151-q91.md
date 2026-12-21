---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q91.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

19. $\mathbf{u} = (2, 1, 1, 2)$, $\mathbf{a} = (4, -4, 2, -2)$

## Hint

Work componentwise in $\mathbb{R}^4$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 8 - 4 + 2 - 4 = 2$ and $\mathbf{a}\cdot\mathbf{a} = 16 + 16 + 4 + 4 = 40$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \tfrac{1}{20}(4, -4, 2, -2) = \left(\tfrac{1}{5}, -\tfrac{1}{5}, \tfrac{1}{10}, -\tfrac{1}{10}\right).$$

Orthogonal component: $\left(\tfrac{9}{5}, \tfrac{6}{5}, \tfrac{9}{10}, \tfrac{21}{10}\right)$.
