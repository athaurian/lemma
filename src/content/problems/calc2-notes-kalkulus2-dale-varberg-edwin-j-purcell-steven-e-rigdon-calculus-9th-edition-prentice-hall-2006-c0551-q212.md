---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 47
question_label: "Sample Test Problem 47"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q212.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

47. Find the slope of the tangent line to the graph of $r = 3 + 3\cos\theta$ at the point on the graph where $\theta = \frac{1}{6}\pi$.

## Hint

Use $\dfrac{dy}{dx} = \dfrac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}$.

## Solution

$r = 3 + 3\cos\theta$ and $r' = -3\sin\theta$. At $\theta = \pi/6$, $r = 3 + \frac{3\sqrt3}{2}$ and $r' = -\frac32$. Then

$$r'\sin\theta + r\cos\theta = -\frac34 + \frac{3\sqrt3}{2}\cdot\frac{\sqrt3}{2}? $$

More carefully, $r\cos\theta = \left(3 + \frac{3\sqrt3}{2}\right)\frac{\sqrt3}{2} = \frac{3\sqrt3}{2} + \frac94$, so the numerator is $-\frac34 + \frac{3\sqrt3}{2} + \frac94 = \frac32 + \frac{3\sqrt3}{2}$.

The denominator is $r'\cos\theta - r\sin\theta = -\frac{3\sqrt3}{4} - \left(3 + \frac{3\sqrt3}{2}\right)\frac12 = -\frac32 - \frac{3\sqrt3}{2}$.

Therefore

$$\frac{dy}{dx} = \frac{\frac32 + \frac{3\sqrt3}{2}}{-\frac32 - \frac{3\sqrt3}{2}} = -1.$$