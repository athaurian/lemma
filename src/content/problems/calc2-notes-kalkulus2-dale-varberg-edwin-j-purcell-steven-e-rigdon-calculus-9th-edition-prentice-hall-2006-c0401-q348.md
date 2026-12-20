---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q348"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 48
question_label: "7.5 Exercise 48"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q348.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assuming $y_0 < L$, for what values of $t$ is the graph of the population size $y(t)$ concave up?

## Hint

Compute $y''$ from $y' = ky(L-y)$ without solving: $y'' = k^2y(L-y)(L-2y)$, so the sign depends only on $y$ versus $L/2$.

## Solution

Differentiate $y' = ky(L-y)$:

$$y'' = ky'(L-y) - kyy' = ky'(L-2y) = k^2y(L-y)(L-2y).$$

When $y_0 < L$ we have $0 < y < L$, so $k^2y(L-y) > 0$ and

$$y'' > 0 \iff L-2y > 0 \iff y < \frac{L}{2}.$$

From $y = \frac{L}{1+Ce^{-kLt}}$ with $C = \frac{L-y_0}{y_0}$,

$$y < \frac{L}{2} \iff 1+Ce^{-kLt} > 2 \iff e^{-kLt} > \frac{1}{C} \iff t < \frac{\ln C}{kL}.$$

Thus the graph is concave up for

$$0 \le t < \frac{1}{kL}\ln\frac{L-y_0}{y_0}$$

when $y_0 < \frac{L}{2}$. If $y_0 \ge \frac{L}{2}$, then $y(t) \ge \frac{L}{2}$ for all $t$ (the solution increases toward $L$), so $y'' \le 0$ and the graph is never concave up.

$$\boxed{y'' > 0 \iff t < \frac{1}{kL}\ln\frac{L-y_0}{y_0} \;\left(\text{when } y_0 < \frac{L}{2}\right)}$$
