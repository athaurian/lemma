---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q210.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find a point-normal equation for the given plane.

21. The plane that passes through the points $P(9, 0, 4)$, $Q(-1, 4, 3)$, and $R(0, 6, 2)$.

## Hint

Use $P$ as the point and $\overrightarrow{PQ}\times\overrightarrow{PR}$ as the normal.

## Solution

$\overrightarrow{PQ} = (-10, 4, -1)$ and $\overrightarrow{PR} = (-9, 6, -2)$, so

$$\mathbf{n} = \overrightarrow{PQ}\times\overrightarrow{PR} = (-2, -11, -24).$$

Point-normal equation with $P(9, 0, 4)$: $-2(x - 9) - 11(y - 0) - 24(z - 4) = 0$.
