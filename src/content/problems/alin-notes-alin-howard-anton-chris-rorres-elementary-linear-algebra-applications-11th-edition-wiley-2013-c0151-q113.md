---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 42
question_label: "T1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed text says R^4 but each vertex is listed with 5 components; transcribed verbatim and computed in R^5."
---

## Problem

T1. Find the lengths of the sides and the interior angles of the triangle in $\mathbb{R}^4$ whose vertices are

$$P(2, 4, 2, 4, 2), \quad Q(6, 4, 4, 4, 6), \quad R(5, 7, 5, 7, 2)$$

## Hint

The side lengths are $\lVert P - Q\rVert$, $\lVert Q - R\rVert$, $\lVert R - P\rVert$; then use the dot product for each angle.

## Solution

$$\overrightarrow{PQ} = (4, 0, 2, 0, 4), \quad \overrightarrow{PR} = (3, 3, 3, 3, 0), \quad \overrightarrow{QR} = (-1, 3, 1, 3, -4).$$

Their norms are all $\sqrt{16 + 4 + 16} = \sqrt{9 + 9 + 9 + 9} = \sqrt{1 + 9 + 1 + 9 + 16} = 6$.

So the triangle is equilateral with side lengths $6, 6, 6$, and every interior angle is $60^\circ$ (for example $\cos\theta = \dfrac{\overrightarrow{PQ}\cdot\overrightarrow{PR}}{36} = \dfrac{18}{36} = \tfrac{1}{2}$ at the vertex $P$).
