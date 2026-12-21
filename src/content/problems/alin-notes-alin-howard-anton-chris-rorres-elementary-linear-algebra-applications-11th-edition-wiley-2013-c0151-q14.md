---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

14. Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercise 12. Find the components of the vector $\mathbf{x}$ that satisfies the equation $2\mathbf{u} - \mathbf{v} + \mathbf{x} = 7\mathbf{x} + \mathbf{w}$.

## Hint

Move the $\mathbf{x}$ terms to one side to get $6\mathbf{x} = 2\mathbf{u} - \mathbf{v} - \mathbf{w}$.

## Solution

From $2\mathbf{u} - \mathbf{v} + \mathbf{x} = 7\mathbf{x} + \mathbf{w}$ we get $6\mathbf{x} = 2\mathbf{u} - \mathbf{v} - \mathbf{w}$, so $\mathbf{x} = \tfrac{1}{6}(2\mathbf{u} - \mathbf{v} - \mathbf{w})$.

With $\mathbf{u} = (1, 2, -3, 5, 0)$, $\mathbf{v} = (0, 4, -1, 1, 2)$, $\mathbf{w} = (7, 1, -4, -2, 3)$:

$$2\mathbf{u} - \mathbf{v} - \mathbf{w} = (2, 4, -6, 10, 0) - (0, 4, -1, 1, 2) - (7, 1, -4, -2, 3) = (-5, -1, -1, 11, -5),$$

so $\mathbf{x} = \left(-\tfrac{5}{6}, -\tfrac{1}{6}, -\tfrac{1}{6}, \tfrac{11}{6}, -\tfrac{5}{6}\right)$.
