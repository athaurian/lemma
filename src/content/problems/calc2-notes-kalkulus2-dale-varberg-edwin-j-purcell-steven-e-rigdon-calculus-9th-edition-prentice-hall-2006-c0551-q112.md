---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 20
question_label: "10.7 Exercise 20"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

20. Sketch the limaçon $r = 3 - 6\sin\theta$, and find the area of the region that is inside its large loop, but outside its small loop.

## Hint

Compute the areas swept where $r \ge 0$ and where $r \le 0$ separately, then subtract.

## Solution

The small loop is traced where $3 - 6\sin\theta \le 0$, for $\pi/6 \le \theta \le 5\pi/6$, and the large loop on the rest of $[0, 2\pi]$. Since both loops are traced with the same integrand $r^2$,

$$A_{\text{small}} = \frac{1}{2}\int_{\pi/6}^{5\pi/6}(3 - 6\sin\theta)^2\,d\theta = 9\pi - \frac{27\sqrt3}{2},$$

$$A_{\text{large}} = \frac{1}{2}\int_{-7\pi/6}^{\pi/6}(3 - 6\sin\theta)^2\,d\theta = 18\pi + \frac{27\sqrt3}{2}.$$

The requested region has area

$$A_{\text{large}} - A_{\text{small}} = 9\pi + 27\sqrt3 \approx 75.04.$$