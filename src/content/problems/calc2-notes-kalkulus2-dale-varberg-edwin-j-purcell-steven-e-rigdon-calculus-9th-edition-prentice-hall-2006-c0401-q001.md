---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q001"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 48
question_label: "7.2 Exercise 48"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q001.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int (\ln x)^4 \, dx$$

*Hint:* Use Problems 39 and 47.

## Hint

Integrate by parts repeatedly, each time differentiating the power of $\ln x$ and integrating $dx$.

## Solution

Write $I_n = \int (\ln x)^n \, dx$. With $u = (\ln x)^n$ and $dv = dx$ we have $du = n(\ln x)^{n-1}\frac{1}{x}\,dx$ and $v = x$, so

$$I_n = x(\ln x)^n - n\int (\ln x)^{n-1} \, dx = x(\ln x)^n - n I_{n-1}.$$

Starting from $I_0 = \int dx = x$:

$$I_1 = x\ln x - x,$$

$$I_2 = x(\ln x)^2 - 2(x\ln x - x) = x(\ln x)^2 - 2x\ln x + 2x,$$

$$I_3 = x(\ln x)^3 - 3x(\ln x)^2 + 6x\ln x - 6x,$$

$$I_4 = x(\ln x)^4 - 4x(\ln x)^3 + 12x(\ln x)^2 - 24x\ln x + 24x.$$

Therefore

$$\int (\ln x)^4 \, dx = \boxed{x(\ln x)^4 - 4x(\ln x)^3 + 12x(\ln x)^2 - 24x\ln x + 24x + C}.$$

