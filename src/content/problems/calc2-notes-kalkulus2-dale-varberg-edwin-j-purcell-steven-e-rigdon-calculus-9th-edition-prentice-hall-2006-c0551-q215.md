---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 50
question_label: "Sample Test Problem 50"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q215.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

50. Find the area of the region that is outside the limaçon $r = 2 + \sin\theta$ and inside the circle $r = 5\sin\theta$.

## Hint

The curves meet where $5\sin\theta = 2 + \sin\theta$, and the circle is the outer curve between the intersection angles.

## Solution

The curves intersect at $\sin\theta = 1/2$, that is, $\theta = \pi/6$ and $5\pi/6$. Between these angles $5\sin\theta \ge 2 + \sin\theta$. Hence

$$A = \frac12\int_{\pi/6}^{5\pi/6}\left[(5\sin\theta)^2 - (2 + \sin\theta)^2\right]d\theta = \frac12\int_{\pi/6}^{5\pi/6}(24\sin^2\theta - 4\sin\theta - 4)\,d\theta.$$

With $24\sin^2\theta = 12(1 - \cos 2\theta)$, the antiderivative is $12\theta - 6\sin 2\theta + 4\cos\theta - 4\theta = 8\theta - 6\sin 2\theta + 4\cos\theta$. Evaluating at $5\pi/6$ and $\pi/6$ gives a difference of $16\pi/3 + 2\sqrt3$, so

$$A = \frac{8\pi}{3} + \sqrt3 \approx 10.110.$$