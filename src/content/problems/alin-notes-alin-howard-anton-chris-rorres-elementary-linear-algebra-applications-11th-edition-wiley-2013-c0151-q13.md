---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

13. Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercise 11. Find the components of the vector $\mathbf{x}$ that satisfies the equation $3\mathbf{u} + \mathbf{v} - 2\mathbf{w} = 3\mathbf{x} + 2\mathbf{w}$.

## Hint

Collect the $\mathbf{x}$ terms on one side: $3\mathbf{x} = 3\mathbf{u} + \mathbf{v} - 4\mathbf{w}$, then divide by 3.

## Solution

From $3\mathbf{u} + \mathbf{v} - 2\mathbf{w} = 3\mathbf{x} + 2\mathbf{w}$ we get $3\mathbf{x} = 3\mathbf{u} + \mathbf{v} - 4\mathbf{w}$, so

$$\mathbf{x} = \mathbf{u} + \tfrac{1}{3}\mathbf{v} - \tfrac{4}{3}\mathbf{w}.$$

With $\mathbf{u} = (-3, 2, 1, 0)$, $\mathbf{v} = (4, 7, -3, 2)$, $\mathbf{w} = (5, -2, 8, 1)$:

$$\mathbf{x} = (-3, 2, 1, 0) + \left(\tfrac{4}{3}, \tfrac{7}{3}, -1, \tfrac{2}{3}\right) - \left(\tfrac{20}{3}, -\tfrac{8}{3}, \tfrac{32}{3}, \tfrac{4}{3}\right) = \left(-\tfrac{25}{3}, 7, -\tfrac{32}{3}, -\tfrac{2}{3}\right).$$
