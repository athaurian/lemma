---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 31
question_label: "10.7 Exercise 31"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

31. Consider the two circles $r = 2a\sin\theta$ and $r = 2b\cos\theta$, with $a$ and $b$ positive.

(a) Find the area of the region inside both circles.

(b) Show that the two circles intersect at right angles.

## Hint

The circles have centers $(0, a)$ and $(b, 0)$ and radii $a$ and $b$. They meet at the pole and where $\tan\theta = b/a$.

## Solution

(a) The circle $r = 2a\sin\theta$ has center $(0, a)$ and radius $a$. The circle $r = 2b\cos\theta$ has center $(b, 0)$ and radius $b$. They intersect at the pole and at $\theta_0 = \arctan(b/a)$, where both radii equal $2ab/\sqrt{a^2 + b^2}$. The common region is bounded by the arc of the first circle for $0 \le \theta \le \theta_0$ and the arc of the second for $\theta_0 \le \theta \le \pi/2$:

$$A = \frac12\int_0^{\theta_0}4a^2\sin^2\theta\,d\theta + \frac12\int_{\theta_0}^{\pi/2}4b^2\cos^2\theta\,d\theta.$$

Since $\int\sin^2 = \frac{\theta}{2} - \frac{\sin 2\theta}{4}$ and $\int\cos^2 = \frac{\theta}{2} + \frac{\sin 2\theta}{4}$, and $\sin 2\theta_0 = \frac{2ab}{a^2+b^2}$,

$$A = a^2\theta_0 + b^2\left(\frac{\pi}{2} - \theta_0\right) - ab.$$

(b) The centers are distance $\sqrt{a^2 + b^2}$ apart, and the radii satisfy $a^2 + b^2 = \left(\sqrt{a^2+b^2}\right)^2$. Two circles are orthogonal exactly when the square of the distance between centers equals the sum of the squares of the radii, so they intersect at right angles.