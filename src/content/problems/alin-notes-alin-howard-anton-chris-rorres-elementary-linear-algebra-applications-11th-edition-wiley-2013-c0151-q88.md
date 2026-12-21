---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

16. $\mathbf{u} = (-1, -2)$, $\mathbf{a} = (-2, 3)$

## Hint

Compute $\dfrac{\mathbf{u}\cdot\mathbf{a}}{\mathbf{a}\cdot\mathbf{a}}\mathbf{a}$, then subtract from $\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 2 - 6 = -4$ and $\mathbf{a}\cdot\mathbf{a} = 13$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = -\tfrac{4}{13}(-2, 3) = \left(\tfrac{8}{13}, -\tfrac{12}{13}\right).$$

Orthogonal component: $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(-1 - \tfrac{8}{13}, -2 + \tfrac{12}{13}\right) = \left(-\tfrac{21}{13}, -\tfrac{14}{13}\right)$.
