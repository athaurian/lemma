---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 21
question_label: "10.7 Exercise 21"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

21. Sketch the region in the first quadrant that is inside the cardioid $r = 3 + 3\cos\theta$ and outside the cardioid $r = 3 + 3\sin\theta$, and find its area.

## Hint

The two cardioids meet at $\theta = \pi/4$ in the first quadrant.

## Solution

In the first quadrant the cardioid $3 + 3\cos\theta$ is the outer curve for $0 \le \theta \le \pi/4$ and $3 + 3\sin\theta$ is the outer one for $\pi/4 \le \theta \le \pi/2$. The requested region lies between them for $0 \le \theta \le \pi/4$, so

$$A = \frac{1}{2}\int_0^{\pi/4}\left[(3 + 3\cos\theta)^2 - (3 + 3\sin\theta)^2\right]d\theta.$$

The integrand is $9(\cos\theta - \sin\theta)(2 + \cos\theta + \sin\theta)$. With $u = \cos\theta + \sin\theta$, $du = (\cos\theta - \sin\theta)d\theta$,

$$A = \frac{9}{2}\int_1^{\sqrt2}(2 + u)\,du = \frac{9}{2}\left[2u + \frac{u^2}{2}\right]_1^{\sqrt2} = \frac{9}{2}\left(2\sqrt2 - \frac{3}{2}\right) = 9\sqrt2 - \frac{27}{4} \approx 5.978.$$