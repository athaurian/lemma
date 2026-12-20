---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q331"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "7.5 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q331.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{1}{(x-1)^2(x+4)^2} \, dx$$

## Hint

Both linear factors are repeated, so allow $\frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{C}{x+4}+\frac{D}{(x+4)^2}$.

## Solution

Factor the denominator:

$$\left(x - 1\right)^{2} \left(x + 4\right)^{2}$$

Set up the partial fractions:

$$\frac{1}{(x-1)^2(x+4)^2} = \frac{A}{x - 1} + \frac{B}{\left(x - 1\right)^{2}} + \frac{C}{x + 4} + \frac{D}{\left(x + 4\right)^{2}}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{1}{(x-1)^2(x+4)^2} = - \frac{2}{125 \left(x - 1\right)} + \frac{1}{25 \left(x - 1\right)^{2}} + \frac{1}{25 \left(x + 4\right)^{2}} + \frac{2}{125 \left(x + 4\right)}$$

Integrate term by term:

$$\int \frac{1}{(x-1)^2(x+4)^2} \, dx = \int \left(- \frac{2}{125 \left(x - 1\right)} + \frac{1}{25 \left(x - 1\right)^{2}} + \frac{1}{25 \left(x + 4\right)^{2}} + \frac{2}{125 \left(x + 4\right)}\right) dx = - \frac{2}{125}\ln\left|x - 1\right| - \frac{1}{25 \left(x - 1\right)} - \frac{1}{25 \left(x + 4\right)} + \frac{2}{125}\ln\left|x + 4\right| + C$$

$$\boxed{- \frac{2}{125}\ln\left|x - 1\right| - \frac{1}{25 \left(x - 1\right)} - \frac{1}{25 \left(x + 4\right)} + \frac{2}{125}\ln\left|x + 4\right| + C}$$
