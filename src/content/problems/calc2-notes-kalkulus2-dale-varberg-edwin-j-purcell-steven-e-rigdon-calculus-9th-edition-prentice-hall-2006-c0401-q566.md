---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q566"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "7.7 Sample Test Problem 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q566.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int_0^{\pi/4} x\sin 2x\,dx$$

## Hint

Integrate by parts with $u=x$ and $dv=\sin 2x\,dx$.

## Solution

With $u = x$ and $dv = \sin 2x\,dx$, $du = dx$ and $v = -\frac12\cos 2x$, so

$$\int x\sin 2x\,dx = -\frac{x}{2}\cos 2x + \frac12\int\cos 2x\,dx = -\frac{x}{2}\cos 2x + \frac14\sin 2x.$$

Hence

$$\int_0^{\pi/4} x\sin 2x\,dx = \left[-\frac{x}{2}\cos 2x + \frac14\sin 2x\right]_0^{\pi/4} = \boxed{\frac14}$$
