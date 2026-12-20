---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 12
question_label: "10.7 Exercise 12"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

12. Sketch the limaçon $r = 2 - 4\cos\theta$, and find the area of the region inside its small loop.

## Hint

The small loop is traced where $r \le 0$, that is, for $-\pi/3 \le \theta \le \pi/3$.

## Solution

The inner loop is traced where $2 - 4\cos\theta \le 0$, on $[-\pi/3, \pi/3]$. By symmetry,

$$A = \frac{1}{2}\int_{-\pi/3}^{\pi/3}(2 - 4\cos\theta)^2\,d\theta = \int_0^{\pi/3}(4 - 16\cos\theta + 16\cos^2\theta)\,d\theta.$$

Since $\int(16\cos^2\theta)\,d\theta = 8\theta + 4\sin 2\theta$,

$$A = \Big[12\theta - 16\sin\theta + 4\sin 2\theta\Big]_0^{\pi/3} = 4\pi - 8\sqrt3 + 2\sqrt3 = 4\pi - 6\sqrt3 \approx 2.174.$$