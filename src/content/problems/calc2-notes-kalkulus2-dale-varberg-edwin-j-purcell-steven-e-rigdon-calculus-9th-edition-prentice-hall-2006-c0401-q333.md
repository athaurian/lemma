---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 33
question_label: "7.5 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{(\sin^3 t - 8\sin^2 t - 1)\cos t}{(\sin t + 3)(\sin^2 t - 4\sin t + 5)} \, dt$$

## Hint

Let $u=\sin t$; the result is a rational function of $u$ with an irreducible quadratic factor.

## Solution

Substitute $u=\sin t$, $du=\cos t\,dt$:

$$\int \frac{u^3-8u^2-1}{(u+3)(u^2-4u+5)} \, du.$$

The numerator and denominator both have degree $3$, so divide first. Since $(u+3)(u^2-4u+5) = u^3-u^2-7u+15$,

$$\frac{u^3-8u^2-1}{(u+3)(u^2-4u+5)} = 1 + \frac{-7u^2+7u-16}{(u+3)(u^2-4u+5)}.$$

The factor $u^2-4u+5 = (u-2)^2+1$ is irreducible, so set up

$$\frac{-7u^2+7u-16}{(u+3)(u^2-4u+5)} = \frac{A}{u+3} + \frac{Bu+C}{u^2-4u+5}.$$

Multiplying out and equating coefficients gives $A=-\frac{50}{13}$, $B=-\frac{41}{13}$, $C=\frac{14}{13}$, so

$$1 + \frac{-7u^2+7u-16}{(u+3)(u^2-4u+5)} = 1 - \frac{50}{13(u+3)} - \frac{41u-14}{13(u^2-4u+5)}.$$

For the last term write $41u-14 = \frac{41}{2}(2u-4) + 68$:

$$-\frac{41u-14}{13(u^2-4u+5)} = -\frac{41}{26}\cdot\frac{2u-4}{u^2-4u+5} - \frac{68}{13}\cdot\frac{1}{(u-2)^2+1}.$$

Integrating in $u$:

$$u - \frac{50}{13}\ln|u+3| - \frac{41}{26}\ln(u^2-4u+5) - \frac{68}{13}\arctan(u-2) + C.$$

Finally substitute back $u=\sin t$:

$$\int \frac{(\sin^3 t - 8\sin^2 t - 1)\cos t}{(\sin t + 3)(\sin^2 t - 4\sin t + 5)} \, dt = \sin t - \frac{50}{13}\ln|\sin t+3| - \frac{41}{26}\ln(\sin^2 t-4\sin t+5) - \frac{68}{13}\arctan(\sin t-2) + C$$

$$\boxed{\sin t - \frac{50}{13}\ln|\sin t+3| - \frac{41}{26}\ln(\sin^2 t-4\sin t+5) - \frac{68}{13}\arctan(\sin t-2) + C}$$
