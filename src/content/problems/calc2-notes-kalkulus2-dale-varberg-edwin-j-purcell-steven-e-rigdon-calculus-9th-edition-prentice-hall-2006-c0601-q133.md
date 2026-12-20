---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 34
question_label: "11.8 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 617 / book p. 608)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the volume of the solid bounded by the elliptic paraboloid $x^2/a^2+y^2/b^2 = h-z$, $h > 0$, and the $xy$-plane is $\pi abh^2/2$, that is, the volume is one-half the area of the base times the height. Hint: Use the method of slabs of Section 5.2.

## Hint

A slab at height $z$ has an elliptical cross section. Add up the slab volumes from $z=0$ to $z=h$.

## Solution

At height $z$ the cross section is

$$\frac{x^2}{a^2}+\frac{y^2}{b^2} = h-z,$$

an ellipse with semi-axes $a\sqrt{h-z}$ and $b\sqrt{h-z}$, hence area $\pi ab(h-z)$. The volume is the sum of the slabs:

$$V = \int_0^h \pi ab(h-z)\,dz = \pi ab\left[h z - \frac{z^2}{2}\right]_0^h = \frac{\pi ab h^2}{2}.$$

The base (at $z=0$) has area $\pi ab h$ and the height is $h$, so $V = \frac{1}{2}\cdot(\pi ab h)\cdot h$, one-half the base area times the height.
