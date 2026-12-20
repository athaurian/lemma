---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 44
question_label: "10.5 Exercise 44"
points: null
language: "en"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

44. The position of a comet with a highly eccentric elliptical orbit ($e$ very near 1) is measured with respect to a fixed polar axis (sun is at a focus but the polar axis is not an axis of the ellipse) at two times, giving the two points $(4, \pi/2)$ and $(3, \pi/4)$ of the orbit. Here distances are measured in astronomical units ($1$ AU $\approx 93$ million miles). For the part of the orbit near the sun, assume that $e = 1$, so the orbit is given by

$$r = \frac{d}{1 + \cos(\theta - \theta_0)}.$$

(a) The two points give two conditions for $d$ and $\theta_0$. Use them to show that $4.24\cos\theta_0 - 3.76\sin\theta_0 - 2 = 0$.

(b) Solve for $\theta_0$ using Newton's Method.

(c) How close does the comet get to the sun?

## Hint

Substitute each point into the equation and equate the two expressions for $d$. For (b) apply Newton's Method to $f(\theta) = 3\cos\theta - (4\sqrt{2} - 3)\sin\theta - \sqrt{2}$, and for (c) use $q = d/2$.

## Solution

(a) The point $(4, \pi/2)$ gives $d = 4(1 + \sin\theta_0)$, and $(3, \pi/4)$ gives $d = 3\left(1 + \frac{\sqrt{2}}{2}(\cos\theta_0 + \sin\theta_0)\right)$. Equating,

$$4 + 4\sin\theta_0 = 3 + \frac{3\sqrt{2}}{2}\cos\theta_0 + \frac{3\sqrt{2}}{2}\sin\theta_0.$$

Multiplying by $\sqrt{2}$ and collecting,

$$3\cos\theta_0 - (4\sqrt{2} - 3)\sin\theta_0 - \sqrt{2} = 0,$$

which is $4.24\cos\theta_0 - 3.76\sin\theta_0 - 2 = 0$ after multiplying by $\sqrt{2}$ and rounding.

(b) Let $f(\theta) = 4.2426\cos\theta - 3.7574\sin\theta - 2$, so $f'(\theta) = -4.2426\sin\theta - 3.7574\cos\theta$. Starting from $\theta = 0$:

$$\theta_1 = 0.5969,\quad \theta_2 = 0.4870,\quad \theta_3 = 0.4853,$$

and the iteration converges to $\theta_0 \approx 0.485$ rad. A second root $\theta_0 \approx 4.349$ rad is reached from a starting value near $\pi$.

(c) $q = d/2$ and $d = 4(1 + \sin\theta_0)$. For $\theta_0 = 0.485$, $d \approx 5.87$ and $q \approx 2.93$ AU. For the second root $d \approx 0.265$ and $q \approx 0.13$ AU. Both parabolas pass through the two observed points, and the observation data alone do not single one out.