---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q057"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the area of the part of the surface of a sphere of radius $a$ between two parallel planes $h$ units apart $(h < 2a)$ is $2\pi ah$. Thus, show that if a right circular cylinder is circumscribed about a sphere then two planes parallel to the base of the cylinder bound regions of the same area on the sphere and the cylinder.

## Hint

Place the sphere at the origin and let the planes be $x = x_1$ and $x = x_2$ with $x_2 - x_1 = h$. For the surface of revolution $y = \sqrt{a^2 - x^2}$ the area element collapses to $2\pi a\,dx$.

## Solution

Put the center of the sphere at the origin, so its surface is $x^2 + y^2 + z^2 = a^2$, and let the two parallel planes be $x = x_1$ and $x = x_2$, with $x_2 - x_1 = h$ and $-a \le x_1 < x_2 \le a$.

The part of the sphere is obtained by revolving $y = \sqrt{a^2 - x^2}$, $x_1 \le x \le x_2$, about the $x$-axis. Here

$$y' = \frac{-x}{\sqrt{a^2-x^2}}, \qquad \sqrt{1 + (y')^2} = \frac{a}{\sqrt{a^2-x^2}} = \frac{a}{y}.$$

The area element is therefore

$$dS = 2\pi y\sqrt{1+(y')^2}\,dx = 2\pi a\,dx,$$

and

$$S = \int_{x_1}^{x_2} 2\pi a\,dx = 2\pi a(x_2 - x_1) = 2\pi ah.$$

The answer depends only on the separation $h$ of the planes, not on their position.

Now take the right circular cylinder of radius $a$ circumscribed about the sphere, with its axis along the $x$-axis. Between the same two planes, its lateral surface has area element $2\pi a\,dx$ as well, so its area is also $2\pi ah$. Thus the two planes cut regions of equal area from the sphere and from the cylinder.
