---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 38
question_label: "10.7 Exercise 38"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q130.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

38. Find the area and length of the lemniscate $r^2 = 8\cos 2\theta$ (see Example 2 of Section 10.6).

## Hint

Each loop spans $-\pi/4 \le \theta \le \pi/4$. For the length use $r^2 + r'^2 = 8\sec 2\theta$.

## Solution

The lemniscate has two loops along the $x$-axis.

Area of both loops:

$$A = 2\cdot\frac{1}{2}\int_{-\pi/4}^{\pi/4}8\cos 2\theta\,d\theta = 8\left[\frac{\sin 2\theta}{2}\right]_{-\pi/4}^{\pi/4} = 8.$$

Length: differentiating $r^2 = 8\cos 2\theta$ gives $2rr' = -16\sin 2\theta$, so $r'^2 = 8\sin^2 2\theta/\cos 2\theta$ and

$$r^2 + r'^2 = 8\cos 2\theta + \frac{8\sin^2 2\theta}{\cos 2\theta} = \frac{8}{\cos 2\theta} = 8\sec 2\theta.$$

Thus each loop has length $\int_{-\pi/4}^{\pi/4}\sqrt{8\sec 2\theta}\,d\theta$, and both loops give

$$L = 2\int_{-\pi/4}^{\pi/4}\sqrt{8\sec 2\theta}\,d\theta \approx 14.833.$$

The integral is improper at $\pm\pi/4$ but converges, since $\sqrt{\sec 2\theta} \sim (\,\pi/2 - 2|\theta|\,)^{-1/2}$.