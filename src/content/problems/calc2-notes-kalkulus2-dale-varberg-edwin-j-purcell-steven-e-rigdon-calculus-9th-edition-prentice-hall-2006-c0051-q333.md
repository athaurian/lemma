---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 64
question_label: "64"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Let $D$ be a bounded, but otherwise arbitrary, region in the first quadrant. Given an angle $\theta$, $0 \le \theta \le \pi/2$, $D$ can be circumscribed by a rectangle whose base makes angle $\theta$ with the $x$-axis as shown in Figure 15. Prove that at some angle this rectangle is a square. (This means that any bounded region can be circumscribed by a square.)

## Hint

Let $w(\theta)$ and $h(\theta)$ be the width and height of the rectangle. Compare $(w(\theta), h(\theta))$ with $(w(\theta + \pi/2), h(\theta + \pi/2))$.

## Solution

Let $w(\theta)$ and $h(\theta)$ be the side lengths of the circumscribing rectangle at angle $\theta$, both continuous in $\theta$ (the extreme coordinates of the bounded region vary continuously as the axes rotate). Rotating the rectangle by $\pi/2$ swaps width and height: $w(\theta + \pi/2) = h(\theta)$ and $h(\theta + \pi/2) = w(\theta)$. Let $g(\theta) = w(\theta) - h(\theta)$. Then $g(0) = w(0) - h(0)$ and $g(\pi/2) = h(0) - w(0) = -g(0)$. If $g(0) = 0$ the rectangle at $\theta = 0$ is a square. Otherwise $g$ changes sign between $0$ and $\pi/2$, so by the Intermediate Value Theorem there is $\theta$ with $g(\theta) = 0$, that is $w(\theta) = h(\theta)$: the rectangle is a square.
