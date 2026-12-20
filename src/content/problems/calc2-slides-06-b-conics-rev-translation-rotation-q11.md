---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 11
question_label: "Example 7"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Find the new equation that results from $xy = 1$ after a rotation of axes through $\theta = \frac{\pi}{4}$. Sketch the graph.

## Hint

For a rotation through $\theta$, use $x = u\cos\theta - v\sin\theta$ and $y = u\sin\theta + v\cos\theta$. At $\theta = \frac{\pi}{4}$ both cosine and sine equal $\frac{\sqrt{2}}{2}$.

## Solution

The required substitutions are

$$
x = u\cos\frac{\pi}{4} - v\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}(u - v),
$$

$$
y = u\sin\frac{\pi}{4} + v\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}(u + v).
$$

The equation $xy = 1$ takes the form

$$
\frac{\sqrt{2}}{2}(u - v) \cdot \frac{\sqrt{2}}{2}(u + v) = 1,
$$

which simplifies to

$$
\frac{u^{2}}{2} - \frac{v^{2}}{2} = 1.
$$

This is a hyperbola in the $uv$-coordinates with $a = b = \sqrt{2}$. The cross-product term has disappeared because the rotation angle was chosen exactly right. Its transverse axis is the $u$-axis, which is the line $y = x$ in the original plane, so the branches open along $y = x$ and approach the asymptotes $u = \pm v$, that is the coordinate axes $x = 0$ and $y = 0$. Sketch the two branches in the first and third quadrants relative to the rotated axes, with vertices at a distance $\sqrt{2}$ from the origin along $y = x$.
