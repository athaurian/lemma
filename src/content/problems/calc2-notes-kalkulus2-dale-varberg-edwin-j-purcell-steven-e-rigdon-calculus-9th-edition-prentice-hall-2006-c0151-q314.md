---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q314
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q314.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A right circular cone is to be inscribed in another right circular cone of given volume, with the same axis and with the vertex of the inner cone touching the base of the outer cone. What must be the ratio of their altitudes for the inscribed cone to have maximum volume?

## Hint

At height $y$ above the base of the outer cone, its cross-section radius is $R(1 - y/H)$.

## Solution

Let the outer cone have base radius $R$ and altitude $H$. The inner cone has its vertex at the center of the outer base, and its base is a circle at height $y$ parallel to the outer base. By similar triangles the radius of that circle is $R\left(1 - \frac{y}{H}\right)$, so

$$V(y) = \frac{\pi}{3} R^{2}\left(1 - \frac{y}{H}\right)^{2} y, \qquad 0 \le y \le H.$$

Ignoring the constant factor,

$$\frac{d}{dy}\left[y\left(1 - \frac{y}{H}\right)^{2}\right] = \left(1 - \frac{y}{H}\right)^{2} - \frac{2y}{H}\left(1 - \frac{y}{H}\right) = \left(1 - \frac{y}{H}\right)\left(1 - \frac{3y}{H}\right).$$

So $V'(y) = 0$ at $y = \frac{H}{3}$ (the other root $y = H$ gives $V = 0$). Hence the ratio of the altitudes is

$$\boxed{\frac{y}{H} = \frac{1}{3}},$$

and the maximum inner volume is $\frac{4}{27}$ of the outer volume.
