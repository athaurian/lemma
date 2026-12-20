---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q611"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 49
question_label: "7.7 Sample Test Problem 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q611.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume when the region created by the $x$-axis, $y$-axis, the curve $y = 2(e^x-1)$ and the curve $x = \ln 3$ is revolved about the line $x = \ln 3$.

## Hint

Use cylindrical shells centered on the line $x = \ln 3$.

## Solution

The region is $0 \le x \le \ln 3$, $0 \le y \le 2(e^x-1)$. Using shells about $x = \ln 3$,

$$V = 2\pi\int_0^{\ln 3}(\ln 3 - x)\cdot 2(e^x-1)\,dx = 4\pi\int_0^{\ln 3}(\ln 3-x)(e^x-1)\,dx.$$

Next, $\int(\ln 3-x)e^x\,dx = e^x(\ln 3-x+1)$, so

$$\int_0^{\ln 3}(\ln 3-x)e^x\,dx = 3 - (\ln 3+1),$$

and $\int_0^{\ln 3}(\ln 3-x)\,dx = \frac{(\ln 3)^2}{2}$. Therefore

$$\boxed{V = 4\pi\left(2-\ln 3-\frac{(\ln 3)^2}{2}\right)}$$
