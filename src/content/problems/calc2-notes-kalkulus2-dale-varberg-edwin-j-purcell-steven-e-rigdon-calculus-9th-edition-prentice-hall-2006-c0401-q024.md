---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 71
question_label: "7.2 Exercise 71"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q024.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the centroid (see Section 5.6) of the region bounded by $y = \ln x^2$ and the $x$-axis from $x = 1$ to $x = e$.

## Hint

On $[1, e]$, $y = \ln x^2 = 2\ln x \ge 0$. Compute the area and the moments $\int x y \, dx$ and $\int \frac{1}{2}y^2 dx$.

## Solution

On $[1, e]$, $y = \ln x^2 = 2\ln x \ge 0$. The area is

$$A = \int_1^e 2\ln x \, dx = 2\left[x\ln x - x\right]_1^e = 2(0 + 1) = 2.$$

The $x$-moment is

$$\int_1^e x y \, dx = \int_1^e 2x\ln x \, dx = 2\left[\frac{x^2}{2}\ln x - \frac{x^2}{4}\right]_1^e = 2\left(\frac{e^2}{4} + \frac{1}{4}\right) = \frac{e^2 + 1}{2},$$

so $\bar{x} = \frac{(e^2+1)/2}{2} = \frac{e^2+1}{4}$.

The $y$-moment is

$$\int_1^e \frac{1}{2}y^2 dx = \frac{1}{2}\int_1^e 4(\ln x)^2 dx = 2\int_1^e (\ln x)^2 dx = 2\left[x(\ln x)^2 - 2x\ln x + 2x\right]_1^e = 2(e - 2),$$

so $\bar{y} = \frac{2(e-2)}{2} = e - 2$. Hence

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{e^2+1}{4}, \quad e - 2\right)}.$$

