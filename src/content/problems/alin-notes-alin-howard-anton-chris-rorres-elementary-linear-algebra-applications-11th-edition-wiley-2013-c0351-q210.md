---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q210.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Example 3 of Section 4.9 we found the orthogonal projection of the vector $\mathbf{x} = (1, 5)$ onto the line through the origin making an angle of $\pi/6$ radians with the positive $x$-axis. Solve that same problem using Theorem 6.3.4.

## Hint

A unit vector along the line is $\mathbf{v} = (\cos(\pi/6), \sin(\pi/6))$. Since $\|\mathbf{v}\| = 1$, Theorem 6.3.4 gives $\operatorname{proj}_{\mathbf{v}}\mathbf{x} = (\mathbf{x} \cdot \mathbf{v})\mathbf{v}$.

## Solution

The line has direction
$$\mathbf{v} = \left(\cos\frac{\pi}{6}, \sin\frac{\pi}{6}\right) = \left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right),$$
a unit vector. Then
$$\mathbf{x} \cdot \mathbf{v} = \frac{\sqrt{3}}{2} + \frac{5}{2} = \frac{5 + \sqrt{3}}{2},$$
so by Theorem 6.3.4 the projection is
$$\operatorname{proj}_{\mathbf{v}}\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{v}}{\|\mathbf{v}\|^{2}}\mathbf{v} = \frac{5 + \sqrt{3}}{2}\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right) = \left(\frac{3 + 5\sqrt{3}}{4}, \frac{5 + \sqrt{3}}{4}\right).$$
This agrees numerically with the earlier result in Example 3 of Section 4.9, about $(2.915, 1.683)$.
