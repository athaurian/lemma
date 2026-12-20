---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q421"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "7.6 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q421.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{dt}{\sqrt{t^2+2t-3}}$

(b) $\int \frac{dt}{\sqrt{t^2+3t-5}}$

## Hint

Complete the square under each square root and use $\int \frac{du}{\sqrt{u^2-a^2}} = \ln\left|u+\sqrt{u^2-a^2}\right| + C$.

## Solution

(a) $t^2+2t-3 = (t+1)^2-4$, so with $u = t+1$ and $a = 2$,

$$\int \frac{dt}{\sqrt{t^2+2t-3}} = \int \frac{du}{\sqrt{u^2-4}} = \ln\left|u+\sqrt{u^2-4}\right| + C,$$

hence

$$\text{(a)} = \boxed{\ln\left|t+1+\sqrt{t^2+2t-3}\right| + C}$$

(b) $t^2+3t-5 = \left(t+\frac{3}{2}\right)^2-\frac{29}{4}$, so with $u = t+\frac{3}{2}$ and $a = \frac{\sqrt{29}}{2}$,

$$\text{(b)} = \boxed{\ln\left|t+\frac{3}{2}+\sqrt{t^2+3t-5}\right| + C}$$
