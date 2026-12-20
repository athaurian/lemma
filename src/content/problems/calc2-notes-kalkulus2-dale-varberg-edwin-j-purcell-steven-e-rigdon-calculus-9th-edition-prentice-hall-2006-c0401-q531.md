---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q531"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 57
question_label: "7.6 Exercise 57"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Over what intervals (on the nonnegative side of the number line) is the error function increasing? Concave up?

## Hint

Compute $\operatorname{erf}'(x)$ and $\operatorname{erf}''(x)$.

## Solution

We have $\operatorname{erf}'(x) = \frac{2}{\sqrt\pi}e^{-x^2}$ and

$$\operatorname{erf}''(x) = -\frac{4x}{\sqrt\pi}e^{-x^2}.$$

On the nonnegative side, $\operatorname{erf}'(x) > 0$ for all $x \ge 0$, so $\operatorname{erf}$ is $\boxed{\text{increasing on } [0,\infty)}$. Since $\operatorname{erf}''(x) < 0$ for $x>0$, it is $\boxed{\text{concave down on } (0,\infty)}$, and it is never concave up there (an inflection point occurs at $x=0$).
