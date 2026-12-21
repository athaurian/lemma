---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q201.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

12. Show that the planes $3x - y + 6z = 7$ and $6x - 2y + 12z = 1$ are parallel, and find the distance between them.

## Hint

Divide the second equation by 2 and compare the left-hand sides.

## Solution

The normals are $(3, -1, 6)$ and $(6, -2, 12) = 2(3, -1, 6)$, so the planes are parallel.

Writing the second plane as $3x - y + 6z = \tfrac{1}{2}$, the distance is

$$D = \frac{|7 - \tfrac{1}{2}|}{\sqrt{9 + 1 + 36}} = \frac{13/2}{\sqrt{46}} = \frac{13}{2\sqrt{46}}.$$
