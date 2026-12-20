---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "7.5 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{\cos t}{\sin^4 t - 16} \, dt$$

## Hint

Let $u=\sin t$; the remaining integral $\int \frac{du}{u^4-16}$ needs partial fractions after factoring $u^4-16$.

## Solution

Substitute $u=\sin t$, $du=\cos t\,dt$:

$$\int \frac{du}{u^4-16}.$$

Since $u^4-16 = (u-2)(u+2)(u^2+4)$, the partial fraction decomposition is

$$\frac{1}{u^4-16} = \frac{1}{32(u-2)} - \frac{1}{32(u+2)} - \frac{1}{8(u^2+4)}.$$

(For instance, write $\frac{1}{(u-2)(u+2)(u^2+4)} = \frac{A}{u-2}+\frac{B}{u+2}+\frac{Cu+D}{u^2+4}$; then $A=\frac{1}{32}$, $B=-\frac{1}{32}$, $C=0$, $D=-\frac{1}{8}$.)

Integrating:

$$\int \frac{du}{u^4-16} = \frac{1}{32}\ln|u-2| - \frac{1}{32}\ln|u+2| - \frac{1}{16}\arctan\frac{u}{2} + C.$$

Substituting back $u=\sin t$:

$$\int \frac{\cos t}{\sin^4 t - 16} \, dt = \frac{1}{32}\ln|\sin t-2| - \frac{1}{32}\ln|\sin t+2| - \frac{1}{16}\arctan\frac{\sin t}{2} + C$$

$$\boxed{\frac{1}{32}\ln|\sin t-2| - \frac{1}{32}\ln|\sin t+2| - \frac{1}{16}\arctan\frac{\sin t}{2} + C}$$
