---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q318.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

A 1-mile track has parallel sides and equal semicircular ends. Find a formula for the area enclosed by the track, $A(d)$, in terms of the diameter $d$ of the semicircles. What is the natural domain for this function?

## Hint

The perimeter consists of two semicircular ends (together a full circle of circumference $\pi d$) and two parallel sides. Use the perimeter to express the length of each straight side in terms of $d$.

## Solution

The two semicircular ends form a circle of diameter $d$ and circumference $\pi d$. The track is 1 mile around, so the two parallel sides have total length $1 - \pi d$ and each has length

$$L = \frac{1 - \pi d}{2}$$

The enclosed region is a rectangle of width $d$ and length $L$ plus a circle of radius $\frac{d}{2}$:

$$A(d) = dL + \pi\left(\frac{d}{2}\right)^{2} = \frac{d(1 - \pi d)}{2} + \frac{\pi d^{2}}{4} = \frac{d}{2} - \frac{\pi d^{2}}{4} = \frac{d(2 - \pi d)}{4}$$

The natural domain requires $d \ge 0$ and $L \ge 0$, that is $0 \le d \le \frac{1}{\pi}$.
