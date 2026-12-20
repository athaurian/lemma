---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q233"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 33
question_label: "7.4 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q233.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Hippocrates of Chios (ca. 430 B.C.) showed that the two shaded regions in Figure 7 have the same area (he squared the lune). Note that $C$ is the center of the lower arc of the lune. Show Hippocrates' result

(a) using calculus and

(b) without calculus.

![Figure 7: the shaded lune above and the shaded square of side a below](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q233-fig1.svg)

## Hint

Let the upper circle have center $0$ and radius $a$, so the lower arc, centered at $C$ with $OC = a$, has radius $\sqrt{2}\,a$ and passes through the ends $A(-a,0)$, $B(a,0)$ of the diameter.

## Solution

Place $0$ at the origin, so the upper circle is $x^{2}+y^{2} = a^{2}$ and $C = (0,-a)$. The lower arc is part of the circle $x^{2}+(y+a)^{2} = 2a^{2}$, which meets the upper circle at $A(-a,0)$ and $B(a,0)$. The shaded square has side $a$, with one corner at the origin and the opposite corner at $C = (0,-a)$.

(a) Using calculus. The upper arc is $y = \sqrt{a^{2}-x^{2}}$ and the lower arc is $y = \sqrt{2a^{2}-x^{2}}-a$. The lune is the region between them, so

$$A = \int_{-a}^{a}\left(\sqrt{a^{2}-x^{2}}-\sqrt{2a^{2}-x^{2}}+a\right)dx.$$

Each piece is a standard integral:

$$\int_{-a}^{a}\sqrt{a^{2}-x^{2}}\,dx = \frac{\pi a^{2}}{2},$$

$$\int_{-a}^{a}\sqrt{2a^{2}-x^{2}}\,dx = \left[\frac{x}{2}\sqrt{2a^{2}-x^{2}}+a^{2}\arcsin\frac{x}{\sqrt{2}\,a}\right]_{-a}^{a} = a^{2}+\frac{\pi a^{2}}{2},$$

and $\int_{-a}^{a}a\,dx = 2a^{2}$. Therefore

$$A = \frac{\pi a^{2}}{2}-\left(a^{2}+\frac{\pi a^{2}}{2}\right)+2a^{2} = a^{2}.$$

(b) Without calculus. The lune is the upper semicircle on diameter $AB$ minus the segment of the lower circle cut off by the chord $AB$. The semicircle has area $\frac{\pi a^{2}}{2}$. Since $CA = CB = \sqrt{2}\,a$ and $\angle ACB = \frac{\pi}{2}$, the segment of the lower circle is a quarter of that circle minus the triangle $ACB$:

$$\frac{1}{4}\pi\left(\sqrt{2}\,a\right)^{2}-\frac{1}{2}\left(\sqrt{2}\,a\right)^{2} = \frac{\pi a^{2}}{2}-a^{2}.$$

Hence the lune has area

$$A = \frac{\pi a^{2}}{2}-\left(\frac{\pi a^{2}}{2}-a^{2}\right) = a^{2}.$$

In both parts,

$$\boxed{A_{\text{lune}} = a^{2} = A_{\text{square}}},$$

which is Hippocrates' result: the lune has exactly the area of the shaded square of side $a$, and also the area of the isosceles right triangle $ACB$.
