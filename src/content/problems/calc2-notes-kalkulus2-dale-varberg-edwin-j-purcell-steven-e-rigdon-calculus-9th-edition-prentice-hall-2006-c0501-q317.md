---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 73
question_label: "10.2 Exercise 73"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q317.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Let $P$ be a point on a ladder of length $a + b$, $P$ being $a$ units from the top end. As the ladder slides with its top end on the $y$-axis and its bottom end on the $x$-axis, $P$ traces out a curve. Find the equation of this curve.

## Hint

Let $\theta$ be the angle between the ladder and the $y$-axis. Write the endpoints as $(0, (a+b)\cos\theta)$ and $((a+b)\sin\theta, 0)$, then locate $P$ on the ladder.

## Solution

Let the top end be $T = (0, (a+b)\cos\theta)$ and the bottom end $B = ((a+b)\sin\theta, 0)$, where $\theta$ is the angle between the ladder and the $y$-axis. Then $|TB| = a + b$.

The point $P$ is $a$ units from $T$ along the ladder, so

$$P = T + \frac{a}{a+b}(B - T) = \left(\frac{a}{a+b}(a+b)\sin\theta,\ \left((a+b) - a\right)\cos\theta\right) = (a\sin\theta,\ b\cos\theta).$$

Hence

$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = \sin^2\theta + \cos^2\theta = 1.$$

The curve is the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.
