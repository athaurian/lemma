---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q608"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 46
question_label: "7.7 Sample Test Problem 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q608.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region under the curve

$$y = \frac{1}{x^2+5x+6}$$

from $x = 0$ to $x = 3$ is rotated about the $x$-axis. Compute the volume of the solid that is generated.

## Hint

Use disks and partial fractions.

## Solution

Using disks,

$$V = \pi\int_0^3\frac{dx}{(x^2+5x+6)^2} = \pi\int_0^3\frac{dx}{(x+2)^2(x+3)^2}.$$

Since $\frac{1}{(x+2)(x+3)} = \frac{1}{x+2}-\frac{1}{x+3}$, squaring gives

$$\frac{1}{(x+2)^2}+\frac{1}{(x+3)^2}-\frac{2}{x+2}+\frac{2}{x+3}.$$

Therefore

$$\int_0^3 = \left[-\frac{1}{x+2}-\frac{1}{x+3}-2\ln(x+2)+2\ln(x+3)\right]_0^3 = \frac{7}{15}+2\ln\frac45,$$

so

$$\boxed{V = \pi\left(\frac{7}{15}+2\ln\frac45\right)}$$
