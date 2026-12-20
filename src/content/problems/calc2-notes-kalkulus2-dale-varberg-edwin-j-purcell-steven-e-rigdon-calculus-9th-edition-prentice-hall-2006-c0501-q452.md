---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q452"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 62
question_label: "10.4 Exercise 62"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

62. Show that if $b = a/4$ in Problem 61, the parametric equations of the hypocycloid may be simplified to
$$x = a\cos^3 t, \qquad y = a\sin^3 t$$
This is called a hypocycloid of four cusps. Sketch it carefully and show that its Cartesian equation is $x^{2/3} + y^{2/3} = a^{2/3}$.

## Hint

For $b = a/4$ the coefficient $\frac{a - b}{b}$ equals $3$. Use $\cos 3t = 4\cos^3 t - 3\cos t$ and $\sin 3t = 3\sin t - 4\sin^3 t$.

## Solution

With $b = \frac{a}{4}$ we have $a - b = \frac{3a}{4}$ and $\frac{a - b}{b} = 3$, so Problem 61 gives
$$x = \frac{3a}{4}\cos t + \frac{a}{4}\cos 3t, \qquad y = \frac{3a}{4}\sin t - \frac{a}{4}\sin 3t.$$
Using the triple-angle identities $\cos 3t = 4\cos^3 t - 3\cos t$ and $\sin 3t = 3\sin t - 4\sin^3 t$,
$$x = \frac{3a}{4}\cos t + \frac{a}{4}\left(4\cos^3 t - 3\cos t\right) = a\cos^3 t,$$
$$y = \frac{3a}{4}\sin t - \frac{a}{4}\left(3\sin t - 4\sin^3 t\right) = a\sin^3 t.$$

For the Cartesian equation, raise both to the power $2/3$ and add:
$$x^{2/3} + y^{2/3} = a^{2/3}\left(\cos^2 t + \sin^2 t\right) = a^{2/3}.$$

Sketch: this is the astroid. It is symmetric in both axes, lies inside the circle $x^2 + y^2 = a^2$, and has four cusps, at $(a, 0)$, $(0, a)$, $(-a, 0)$ and $(0, -a)$, where it meets that circle. Between consecutive cusps it sags toward the origin, and it is traced once as $t$ runs from $0$ to $2\pi$.
