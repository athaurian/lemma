---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q079"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 42
question_label: "10.6 Exercise 42"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

42. A line segment $L$ of length $2$ has its two end points on the $x$- and $y$-axes, respectively. The point $P$ is on $L$ and is such that $OP$ is perpendicular to $L$. Show that the set of points $P$ satisfying this condition is a four-leaved rose by finding its polar equation.

## Hint

If $P$ has polar coordinates $(r, \theta)$, then $OP$ is perpendicular to $L$, so $L$ has equation $x\cos\theta + y\sin\theta = r$. Its intercepts determine the length.

## Solution

Let $P = (r, \theta)$. The line $L$ is perpendicular to $OP$ and passes through $P$, so

$$x\cos\theta + y\sin\theta = r.$$

Its $x$- and $y$-intercepts are $a = r/\cos\theta$ and $b = r/\sin\theta$. The length of $L$ is $2$, so

$$a^2 + b^2 = 4 \quad\Longrightarrow\quad \frac{r^2}{\cos^2\theta} + \frac{r^2}{\sin^2\theta} = 4.$$

Thus

$$r^2 = \frac{4\cos^2\theta\sin^2\theta}{\cos^2\theta + \sin^2\theta} = \sin^2 2\theta, \qquad \text{so} \qquad r = \sin 2\theta.$$

The equation $r = \sin 2\theta$ is a four-leaved rose: over $0 \le \theta \le 2\pi$ the absolute value $|r|$ has four maxima, at $\theta = \pi/4, 3\pi/4, 5\pi/4, 7\pi/4$.