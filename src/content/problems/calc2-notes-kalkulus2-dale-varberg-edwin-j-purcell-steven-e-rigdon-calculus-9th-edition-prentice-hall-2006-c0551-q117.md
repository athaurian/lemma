---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q117"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 25
question_label: "10.7 Exercise 25"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q117.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

25. Find all points on the limaçon $r = 1 - 2\sin\theta$ where the tangent line is horizontal.

## Hint

Set the numerator $r'\sin\theta + r\cos\theta$ equal to zero.

## Solution

$r' = -2\cos\theta$, so

$$r'\sin\theta + r\cos\theta = -2\cos\theta\sin\theta + (1 - 2\sin\theta)\cos\theta = \cos\theta(1 - 4\sin\theta).$$

Thus $\cos\theta = 0$ or $\sin\theta = 1/4$.

- $\theta = \pi/2$: $r = -1$, giving $(0, -1)$.
- $\theta = 3\pi/2$: $r = 3$, giving $(0, -3)$.
- $\sin\theta = 1/4$: $r = 1/2$ and $\cos\theta = \pm\sqrt{15}/4$, giving $\left(\pm\frac{\sqrt{15}}{8}, \frac{1}{8}\right)$.

At each of these the denominator $-2\cos^2\theta - (1-2\sin\theta)\sin\theta$ is nonzero, so the tangent really is horizontal.