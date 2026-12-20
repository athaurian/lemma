---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q568
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 68
question_label: '68'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q568.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

A point $P$ is moving in the plane so that its coordinates after $t$ seconds are $(4\cos 2t, 7\sin 2t)$, measured in feet.

(a) Show that $P$ is following an elliptical path. Hint: Show that $(x/4)^2 + (y/7)^2 = 1$, which is an equation of an ellipse.

(b) Obtain an expression for $L$, the distance of $P$ from the origin at time $t$.

(c) How fast is the distance between $P$ and the origin changing when $t = \pi/8$? You will need the fact that $D_u(\sqrt{u}) = 1/(2\sqrt{u})$ (see Example 4 of Section 2.2).

## Hint

For (a) eliminate $t$ using $\cos^2 2t + \sin^2 2t = 1$. For (b) use $L = \sqrt{x^2 + y^2}$. For (c) differentiate $L^2$ with respect to $t$ and use $2L\,dL/dt = d(L^2)/dt$.

## Solution

(a) $x = 4\cos 2t$ and $y = 7\sin 2t$, so

$$\left(\frac{x}{4}\right)^2 + \left(\frac{y}{7}\right)^2 = \cos^2 2t + \sin^2 2t = 1,$$

which is an ellipse with semi-axes $4$ and $7$. Hence $P$ follows an elliptical path.

(b) The distance from the origin is

$$L = \sqrt{x^2 + y^2} = \sqrt{16\cos^2 2t + 49\sin^2 2t}.$$

(c) Differentiate $L^2 = 16\cos^2 2t + 49\sin^2 2t$:

$$\frac{d}{dt}(L^2) = -64\sin 2t\cos 2t + 196\sin 2t\cos 2t = 132\sin 2t\cos 2t = 66\sin 4t.$$

Since $\dfrac{d}{dt}(L^2) = 2L\dfrac{dL}{dt}$,

$$\frac{dL}{dt} = \frac{66\sin 4t}{2L} = \frac{33\sin 4t}{L}.$$

At $t = \pi/8$: $\sin 4t = \sin(\pi/2) = 1$ and

$$L = \sqrt{16\cdot\frac{1}{2} + 49\cdot\frac{1}{2}} = \sqrt{\frac{65}{2}}.$$

Therefore

$$\frac{dL}{dt} = \frac{33}{\sqrt{65/2}} = \frac{33\sqrt{130}}{65} \approx 5.79 \text{ ft/s}.$$
