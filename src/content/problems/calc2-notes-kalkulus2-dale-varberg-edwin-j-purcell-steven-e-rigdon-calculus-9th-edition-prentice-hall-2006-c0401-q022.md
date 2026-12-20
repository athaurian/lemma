---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 69
question_label: "7.2 Exercise 69"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region bounded by the graphs of $y = x\sin x$ and $y = x\cos x$ from $x = 0$ to $x = \pi/4$.

## Hint

On $[0, \pi/4]$ we have $\cos x \ge \sin x$, so integrate $x(\cos x - \sin x)$ term by term with integration by parts.

## Solution

On $[0, \pi/4]$, $\cos x \ge \sin x$ and $x \ge 0$, so $x\cos x \ge x\sin x$ and the area is

$$A = \int_0^{\pi/4} x(\cos x - \sin x)\,dx.$$

By parts, $\int x\cos x \, dx = x\sin x + \cos x$ and $\int x\sin x \, dx = -x\cos x + \sin x$, so

$$A = \left[x\sin x + \cos x + x\cos x - \sin x\right]_0^{\pi/4}.$$

At $x = \pi/4$, $\sin x = \cos x = \frac{\sqrt{2}}{2}$, so the value is $\frac{\pi}{4}\cdot\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} + \frac{\pi}{4}\cdot\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} = \frac{\pi\sqrt{2}}{4}$. At $x = 0$ the value is $0 + 1 + 0 - 0 = 1$. Hence

$$\boxed{A = \frac{\pi\sqrt{2}}{4} - 1}.$$

