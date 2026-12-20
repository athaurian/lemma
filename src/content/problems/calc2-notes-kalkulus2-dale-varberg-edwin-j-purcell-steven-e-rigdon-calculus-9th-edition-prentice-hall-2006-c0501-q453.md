---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q453"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 63
question_label: "10.4 Exercise 63"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

63. The curve traced by a point on a circle of radius $b$ as it rolls without slipping on the outside of a fixed circle of radius $a$ is called an epicycloid. Show that it has parametric equations
$$x = (a + b)\cos t - b\cos\frac{a + b}{b}t$$
$$y = (a + b)\sin t - b\sin\frac{a + b}{b}t$$
(See the hint in Problem 61.)

## Hint

Mimic Problem 61. The center of the rolling circle is now at distance $a + b$ from $O$, and the contact radius $CB$ points inward, toward $O$.

## Solution

Let $A = (a, 0)$ be the starting position of the tracing point $P$ and let $t = \angle AOB$. The contact point is $B = (a\cos t, a\sin t)$ and the center of the rolling circle is
$$C = \left((a + b)\cos t, (a + b)\sin t\right),$$
outside the fixed circle.

Rolling without slipping means the arc $AB = at$ equals the arc rolled on the small circle, so the small circle turns through $\frac{at}{b}$ along its rim. At $t = 0$ the vector $CP$ points toward $O$, that is, in the direction $\pi$. Because the circle rolls on the outside, the rotation of $CP$ is $\pi + t + \frac{a}{b}t$, so
$$x = (a + b)\cos t + b\cos\left(\pi + t + \frac{a}{b}t\right) = (a + b)\cos t - b\cos\left(\frac{a + b}{b}t\right),$$
$$y = (a + b)\sin t + b\sin\left(\pi + t + \frac{a}{b}t\right) = (a + b)\sin t - b\sin\left(\frac{a + b}{b}t\right).$$
At $t = 0$ this gives $x = (a + b) - b = a$, $y = 0$, as required.
