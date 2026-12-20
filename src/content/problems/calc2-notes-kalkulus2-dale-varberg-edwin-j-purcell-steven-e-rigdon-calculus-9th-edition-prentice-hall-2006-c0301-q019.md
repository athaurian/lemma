---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q019"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q019.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

A round hole of radius $a$ is drilled through the center of a solid sphere of radius $b$ (assume that $b > a$). Find the volume of the solid that remains.

## Hint

Slice perpendicular to the axis of the hole. At distance $x$ from the center, the sphere has a circular cross-section of radius $\sqrt{b^2 - x^2}$ and the hole removes a disk of radius $a$.

## Solution

Put the axis of the hole along the $x$-axis. At position $x$ the cross-section of the sphere is a disk of radius $\sqrt{b^2 - x^2}$. The hole removes a disk of radius $a$ whenever $\sqrt{b^2 - x^2} \ge a$, that is, when $x^2 \le b^2 - a^2$.

Let $h = \sqrt{b^2 - a^2}$. For $-h \le x \le h$ the remaining cross-section is an annulus of area
$$A(x) = \pi\left[\left(b^2 - x^2\right) - a^2\right] = \pi\left(h^2 - x^2\right),$$
and for $|x| > h$ nothing remains.

Integrating the cross-sectional area,
$$V = \pi\int_{-h}^{h}\left(h^2 - x^2\right)dx = \pi\left[h^2x - \frac{x^3}{3}\right]_{-h}^{h} = \pi\left[\left(h^3 - \frac{h^3}{3}\right) - \left(-h^3 + \frac{h^3}{3}\right)\right].$$

This is
$$V = \pi\left(\frac{2h^3}{3} + \frac{2h^3}{3}\right) = \frac{4\pi h^3}{3}.$$

Substituting $h = \sqrt{b^2 - a^2}$ gives
$$V = \boxed{\frac{4\pi}{3}\left(b^2 - a^2\right)^{3/2}}.$$

The result depends only on the half-height $h$ of the hole, not on $b$ and $a$ separately.
