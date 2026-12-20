---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "7.3 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \cot^{5} 2t \, dt$$

## Hint

Put $v = 2t$ and write $\cot^{5}v = \cot^{3}v(\csc^{2}v-1)$.

## Solution

With $v = 2t$, $dt = dv/2$:

$$\int \cot^{5}2t\,dt = \frac{1}{2}\int \cot^{5}v\,dv = \frac{1}{2}\int \cot^{3}v\csc^{2}v\,dv - \frac{1}{2}\int \cot^{3}v\,dv.$$

Since $\int \cot^{3}v\csc^{2}v\,dv = -\dfrac{\cot^{4}v}{4}$ and (Exercise 22) $\int \cot^{3}v\,dv = -\dfrac{\cot^{2}v}{2}-\ln|\sin v|$,

$$\boxed{\int \cot^{5} 2t \, dt = -\frac{\cot^{4}2t}{8}+\frac{\cot^{2}2t}{4}+\frac{\ln|\sin 2t|}{2}+C}$$
