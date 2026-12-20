---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q66"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "13.5 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q66.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the center of mass of that part of the cardioid of Problem 26 that is outside the circle $r=a$.

## Hint

The region is $a\le r\le a(1+\sin\theta)$ for $0\le\theta\le\pi$, symmetric about the $y$-axis. Its area is $a^2(8+\pi)/4$.

## Solution

The cardioid lies outside the circle exactly where $\sin\theta\ge 0$, that is for $0\le\theta\le\pi$, and the region is symmetric about the $y$-axis, so $\bar{x}=0$. Its area is $$A=\frac{1}{2}\int_0^{\pi}\left[a^2(1+\sin\theta)^2-a^2\right]d\theta = \frac{a^2}{2}\left(4+\frac{\pi}{2}\right) = \frac{a^2(8+\pi)}{4}.$$ Then $$M_x=\int_0^{\pi}\int_a^{a(1+\sin\theta)} r^2\sin\theta\,dr\,d\theta = \frac{a^3}{3}\left(4+\frac{15\pi}{8}\right) = \frac{a^3(32+15\pi)}{24}$$ $$\bar{y}=\frac{M_x}{A}=\boxed{\frac{a(32+15\pi)}{6(8+\pi)}}$$
