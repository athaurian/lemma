---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 87
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---

## Problem

Are the vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$ in part (a) of the accompanying figure linearly independent? What about those in part (b)? Explain.

![Two cubes with vectors v1, v2, v3 drawn inside each](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q87-fig1-fallback.png)

## Hint

Three vectors in $\mathbb{R}^3$ are linearly dependent exactly when they are coplanar once their initial points are placed at the origin.

## Solution

Three vectors in $\mathbb{R}^3$ are linearly dependent if and only if they lie in a common plane when drawn with a common initial point, since that plane condition means one of them is a combination of the other two.

In part (a) the three arrows point in three genuinely different directions and no single plane contains all of them, so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent.

In part (b) the three arrows lie in one and the same plane of the cube, so the vectors are linearly dependent.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 15. (a) Linearly independent (b) Linearly dependent
