---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q451"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 61
question_label: "10.4 Exercise 61"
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

61. Let a circle of radius $b$ roll, without slipping, inside a fixed circle of radius $a$, $a > b$. A point $P$ on the rolling circle traces out a curve called a hypocycloid. Find parametric equations of the hypocycloid. Hint: Place the origin $O$ of Cartesian coordinates at the center of the fixed, larger circle, and let the point $A(a, 0)$ be one position of the tracing point $P$. Denote by $B$ the moving point of tangency of the two circles, and let $t$, the radian measure of the angle $AOB$, be the parameter (see Figure 11).

## Hint

Let $t = \angle AOB$. The center $C$ of the rolling circle lies on $OB$ at distance $a - b$ from $O$. Rolling without slipping says that the arc $AB$ on the fixed circle, of length $at$, has been unwound on the small circle.

## Solution

With $O$ at the center and $A = (a, 0)$, the contact point is $B = (a\cos t, a\sin t)$ and the center of the rolling circle is
$$C = \left((a - b)\cos t, (a - b)\sin t\right),$$
since $C$ lies on $OB$ at distance $a - b$ from $O$.

Because the circle rolls without slipping, the arc $AB$ of the fixed circle, of length $at$, equals the arc rolled out on the small circle, so the small circle turns through the angle $\frac{at}{b}$ measured against the line $CB$. At $t = 0$ the vector $CP$ points along the positive $x$-axis, in the same direction as $OC$ extended. As the wheel rolls inside the fixed circle, the direction of $CP$ is
$$\theta = t - \frac{a}{b}t = -\frac{a - b}{b}t,$$
where the term $t$ tracks the rotation of the line $CB$ and $-\frac{a}{b}t$ accounts for the rolling.

Therefore
$$x = (a - b)\cos t + b\cos\theta = (a - b)\cos t + b\cos\left(\frac{a - b}{b}t\right),$$
$$y = (a - b)\sin t + b\sin\theta = (a - b)\sin t - b\sin\left(\frac{a - b}{b}t\right),$$
using that $\cos$ is even and $\sin$ is odd.

Check: with $b = a/2$ this gives $x = a\cos t$, $y = 0$, the diameter segment (the Tusi couple), as it should.
