---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q534"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 60
question_label: "7.6 Exercise 60"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coordinates of the first inflection point of the Fresnel function $S(x)$ that is to the right of the origin.

## Hint

Solve $S''(x) = 0$ for the smallest positive $x$.

## Solution

We have $S'(x) = \sin\left(\frac{\pi x^2}{2}\right)$ and

$$S''(x) = \pi x\cos\left(\frac{\pi x^2}{2}\right).$$

For $x>0$, $S''(x) = 0$ when $\frac{\pi x^2}{2} = \frac{\pi}{2} + n\pi$, that is $x^2 = 1+2n$. The smallest positive solution is $x=1$, and $S''$ changes sign there. The height is

$$S(1) = \int_0^1 \sin\left(\frac{\pi t^2}{2}\right)dt \approx 0.438259.$$

So the first inflection point to the right of the origin is

$$\boxed{\left(1,\ \int_0^1\sin\frac{\pi t^2}{2}\,dt\right) \approx (1,\ 0.4383)}$$
