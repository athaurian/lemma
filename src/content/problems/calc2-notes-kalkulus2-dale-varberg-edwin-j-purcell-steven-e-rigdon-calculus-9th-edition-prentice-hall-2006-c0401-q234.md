---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q234"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "7.4 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q234.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Generalize the idea in Problem 33 by finding a formula for the area of the shaded lune shown in Figure 8.

![Figure 8: the shaded lune of the small circle of radius a, outside the circle of radius b centered at C](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q234-fig1.svg)

## Hint

Both circles pass through the ends $(\pm a,0)$ of the diameter of the small circle, so if $OC = d$ then $d^{2}+a^{2} = b^{2}$. The lune is the upper semicircle of the small circle minus a circular segment of the big one.

## Solution

Let the small circle have center $0 = (0,0)$ and radius $a$, and let the big circle have center $C = (0,-d)$ and radius $b$. Since both circles pass through $(\pm a,0)$,

$$d^{2}+a^{2} = b^{2}, \qquad d = \sqrt{b^{2}-a^{2}}.$$

The lune is the part of the small circle outside the big one.

Calculus. The upper arcs are $y = \sqrt{a^{2}-x^{2}}$ and $y = \sqrt{b^{2}-x^{2}}-d$, so

$$A = \int_{-a}^{a}\left(\sqrt{a^{2}-x^{2}}-\sqrt{b^{2}-x^{2}}+d\right)dx.$$

Now

$$\int_{-a}^{a}\sqrt{a^{2}-x^{2}}\,dx = \frac{\pi a^{2}}{2},$$

$$\int_{-a}^{a}\sqrt{b^{2}-x^{2}}\,dx = \left[\frac{x}{2}\sqrt{b^{2}-x^{2}}+\frac{b^{2}}{2}\arcsin\frac{x}{b}\right]_{-a}^{a} = a\sqrt{b^{2}-a^{2}}+b^{2}\arcsin\frac{a}{b},$$

and $\int_{-a}^{a}d\,dx = 2ad$. Therefore

$$A = \frac{\pi a^{2}}{2}-a\sqrt{b^{2}-a^{2}}-b^{2}\arcsin\frac{a}{b}+2a\sqrt{b^{2}-a^{2}},$$

that is,

$$A = \frac{\pi a^{2}}{2}+a\sqrt{b^{2}-a^{2}}-b^{2}\arcsin\frac{a}{b}.$$

Geometry. The same result comes from the segment argument of Problem 33. The big circle cuts off, above the chord through $(\pm a,0)$, a segment with central angle $2\theta$, where $\cos\theta = d/b$ and $\sin\theta = a/b$. That segment has area

$$b^{2}\theta-\frac{1}{2}b^{2}\sin 2\theta = b^{2}\arccos\frac{d}{b}-ad,$$

so the lune is

$$A = \frac{\pi a^{2}}{2}-\left(b^{2}\arccos\frac{d}{b}-ad\right) = \frac{\pi a^{2}}{2}+ad-b^{2}\arccos\frac{d}{b}.$$

Since $\arccos(d/b) = \arcsin(a/b)$, both derivations agree:

$$\boxed{A = \frac{\pi a^{2}}{2}+a\sqrt{b^{2}-a^{2}}-b^{2}\arcsin\frac{a}{b}}.$$

For $b = \sqrt{2}\,a$ this reduces to $A = a^{2}$, the result of Problem 33.
