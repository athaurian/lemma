---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 8
question_label: "Example 4 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 29-30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that
$$I = \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}.$$

## Hint

Compute the volume under $z=e^{-x^2-y^2}$ in two ways: over a square in Cartesian coordinates and over a disk in polar coordinates. Both must give the same limit.

## Solution

First recall that
$$I = \int_0^\infty e^{-x^2}\,dx = \lim_{b\to\infty}\int_0^b e^{-x^2}\,dx.$$
Let $V_b$ be the volume of the solid that lies under the surface $z=e^{-x^2-y^2}$ and above the square with vertices $(\pm b,\pm b)$. Then
$$V_b = \int_{-b}^b\int_{-b}^b e^{-x^2-y^2}\,dy\,dx = \int_{-b}^b e^{-x^2}\left[\int_{-b}^b e^{-y^2}\,dy\right]dx = \left[\int_{-b}^b e^{-x^2}\,dx\right]^2 = 4\left[\int_0^b e^{-x^2}\,dx\right]^2.$$
It follows that the volume of the region under $z=e^{-x^2-y^2}$ above the whole $xy$-plane is
$$V = \lim_{b\to\infty}V_b = \lim_{b\to\infty}4\left[\int_0^b e^{-x^2}\,dx\right]^2 = 4\left[\int_0^\infty e^{-x^2}\,dx\right]^2 = 4I^2. \qquad (1)$$
On the other hand, we can also calculate $V$ using polar coordinates. Here $V$ is the limit as $a\to\infty$ of $V_a$, the volume of the solid under the surface $z=e^{-x^2-y^2}=e^{-r^2}$ above the circular region of radius $a$ centered at the origin:
$$V = \lim_{a\to\infty}V_a = \lim_{a\to\infty}\int_0^{2\pi}\int_0^a e^{-r^2}r\,dr\,d\theta = \lim_{a\to\infty}\int_0^{2\pi}\left[-\frac{1}{2}e^{-r^2}\right]_0^a d\theta = \lim_{a\to\infty}\frac{1}{2}\int_0^{2\pi}\left[1-e^{-a^2}\right]d\theta = \lim_{a\to\infty}\pi\left[1-e^{-a^2}\right] = \pi. \qquad (2)$$
Equating the two values obtained for $V$ in (1) and (2) yields $4I^2=\pi$, or $I=\frac{1}{2}\sqrt{\pi}$, as desired.
