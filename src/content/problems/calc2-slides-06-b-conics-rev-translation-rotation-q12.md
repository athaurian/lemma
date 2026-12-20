---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 12
question_label: "Example 8"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (pp. 36-37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Make a rotation of axes to eliminate the cross-product term in

$$
4x^{2} + 2\sqrt{3}xy + 2y^{2} + 10\sqrt{3}x + 10y = 5.
$$

Then sketch the graph.

## Hint

For $Ax^{2} + Bxy + Cy^{2} + Dx + Ey + F = 0$, choose $\theta$ with $\cot 2\theta = \frac{A - C}{B}$. Here $A = 4$, $B = 2\sqrt{3}$, and $C = 2$.

## Solution

Compute

$$
\cot 2\theta = \frac{A - C}{B} = \frac{4 - 2}{2\sqrt{3}} = \frac{1}{\sqrt{3}},
$$

which means that $2\theta = \frac{\pi}{3}$ and $\theta = \frac{\pi}{6}$. The appropriate substitutions are

$$
x = u\cos\frac{\pi}{6} - v\sin\frac{\pi}{6} = \frac{\sqrt{3}u - v}{2},
$$

$$
y = u\sin\frac{\pi}{6} + v\cos\frac{\pi}{6} = \frac{u + \sqrt{3}v}{2}.
$$

Substituting into the given equation and expanding:

$$
4\frac{(\sqrt{3}u - v)^{2}}{4} + 2\sqrt{3}\frac{(\sqrt{3}u - v)(u + \sqrt{3}v)}{4} + 2\frac{(u + \sqrt{3}v)^{2}}{4} + 10\sqrt{3}\frac{\sqrt{3}u - v}{2} + 10\frac{u + \sqrt{3}v}{2} = 5.
$$

After simplifying, the cross-product term cancels and

$$
5u^{2} + v^{2} + 20u = 5.
$$

To put this equation in recognizable form, complete the square:

$$
5(u^{2} + 4u + 4) + v^{2} = 5 + 20,
$$

$$
\frac{(u + 2)^{2}}{5} + \frac{v^{2}}{25} = 1.
$$

This is a vertical ellipse with center at $u = -2$, $v = 0$, with semi-major axis $a = 5$ along the $v$-direction and semi-minor axis $b = \sqrt{5}$ along the $u$-direction. Its vertices in $uv$-coordinates are $(-2, \pm 5)$ and its co-vertices are $(-2 \pm \sqrt{5}, 0)$. Because the $u$-axis makes an angle $\theta = \frac{\pi}{6}$ with the positive $x$-axis, sketch the dashed $u$ and $v$ axes at that angle and draw the ellipse centered at $(-2, 0)$ in the $uv$-plane, elongated along $v$. A further translation $r = u + 2$, $s = v$ gives the standard equation $\frac{r^{2}}{5} + \frac{s^{2}}{25} = 1$.
