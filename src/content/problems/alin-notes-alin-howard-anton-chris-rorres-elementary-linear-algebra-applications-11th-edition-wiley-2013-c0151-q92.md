---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q92.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

20. $\mathbf{u} = (5, 0, -3, 7)$, $\mathbf{a} = (2, 1, -1, -1)$

## Hint

Compute the projection first, then subtract.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 10 + 0 + 3 - 7 = 6$ and $\mathbf{a}\cdot\mathbf{a} = 4 + 1 + 1 + 1 = 7$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \tfrac{6}{7}(2, 1, -1, -1) = \left(\tfrac{12}{7}, \tfrac{6}{7}, -\tfrac{6}{7}, -\tfrac{6}{7}\right).$$

Orthogonal component: $\left(\tfrac{23}{7}, -\tfrac{6}{7}, -\tfrac{15}{7}, \tfrac{55}{7}\right)$.
