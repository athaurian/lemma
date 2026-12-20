---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "14.2 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (2x + 9z)\,ds; \quad C \text{ is the curve } x = t,\ y = t^2,\ z = t^3,\ 0 \le t \le 1.$$

## Hint

$ds = \sqrt{1 + (2t)^2 + (3t^2)^2}\,dt$, and notice that the derivative of $1+4t^2+9t^4$ is proportional to $2t+9t^3$.

## Solution

Here $x' = 1$, $y' = 2t$, $z' = 3t^2$, so
$$ds = \sqrt{1 + 4t^2 + 9t^4}\,dt.$$
Also $2x + 9z = 2t + 9t^3$. Since $\dfrac{d}{dt}(1+4t^2+9t^4) = 8t + 36t^3 = 4(2t+9t^3)$,
$$\int_C (2x+9z)\,ds = \int_0^1 (2t+9t^3)\sqrt{1+4t^2+9t^4}\,dt = \frac{1}{4}\cdot\frac{2}{3}\left[(1+4t^2+9t^4)^{3/2}\right]_0^1 = \frac{14\sqrt{14}-1}{6}.$$
