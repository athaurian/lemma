---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q407"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "7.6 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q407.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int_1^2 \frac{1}{x^2+6x+8}\,dx$$

## Hint

Factor $x^2+6x+8 = (x+2)(x+4)$ and use partial fractions.

## Solution

Since $x^2+6x+8 = (x+2)(x+4)$,

$$\frac{1}{(x+2)(x+4)} = \frac{1}{2}\left(\frac{1}{x+2} - \frac{1}{x+4}\right).$$

Hence

$$\int_1^2 \frac{dx}{x^2+6x+8} = \frac{1}{2}\left[\ln\left|\frac{x+2}{x+4}\right|\right]_1^2 = \frac{1}{2}\left(\ln\frac{4}{6} - \ln\frac{3}{5}\right) = \boxed{\frac{1}{2}\ln\frac{10}{9}}$$
