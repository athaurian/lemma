---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 29
question_label: "10.7 Exercise 29"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q121.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

29. Find the total area of the rose $r = a\cos n\theta$, where $n$ is a positive integer.

## Hint

The rose is traced twice over $[0, 2\pi]$, so its area is one quarter of $\int_0^{2\pi} r^2\,d\theta$.

## Solution

Over $[0, 2\pi]$ the rose $r = a\cos n\theta$ is traced exactly twice, so

$$A = \frac14\int_0^{2\pi} a^2\cos^2 n\theta\,d\theta = \frac{a^2}{4}\cdot\pi = \frac{\pi a^2}{4}.$$

This agrees with direct petal counts. For odd $n$ there are $n$ petals of area $\frac{\pi a^2}{4n}$ each. For even $n$ there are $2n$ petals of area $\frac{\pi a^2}{8n}$ each. Both totals equal $\frac{\pi a^2}{4}$.