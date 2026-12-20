---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 36
question_label: "7.5 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q336.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{\sin t\,(4\cos^2 t - 1)}{\cos t\,(1+2\cos^2 t+\cos^4 t)} \, dt$$

## Hint

Substitute $u=\cos t$; since $1+2\cos^2 t+\cos^4 t=(1+\cos^2 t)^2$, the result is a rational function in $u$.

## Solution

Since $1+2\cos^2 t+\cos^4 t = (1+\cos^2 t)^2$, substitute $u=\cos t$, $du=-\sin t\,dt$:

$$-\int \frac{4u^2-1}{u(1+u^2)^2} \, du.$$

Decompose

$$\frac{4u^2-1}{u(1+u^2)^2} = \frac{A}{u} + \frac{Bu+C}{1+u^2} + \frac{Du+E}{(1+u^2)^2}.$$

Multiplying out and equating coefficients gives $A=-1$, $B=1$, $C=0$, $D=5$, $E=0$:

$$\frac{4u^2-1}{u(1+u^2)^2} = -\frac{1}{u} + \frac{u}{1+u^2} + \frac{5u}{(1+u^2)^2}.$$

So

$$-\int \frac{4u^2-1}{u(1+u^2)^2} \, du = \ln|u| - \frac{1}{2}\ln(1+u^2) + \frac{5}{2(1+u^2)} + C.$$

Substituting back $u=\cos t$:

$$\int \frac{\sin t\,(4\cos^2 t - 1)}{\cos t\,(1+2\cos^2 t+\cos^4 t)} \, dt = \ln|\cos t| - \frac{1}{2}\ln(1+\cos^2 t) + \frac{5}{2(1+\cos^2 t)} + C$$

$$\boxed{\ln|\cos t| - \frac{1}{2}\ln(1+\cos^2 t) + \frac{5}{2(1+\cos^2 t)} + C}$$
