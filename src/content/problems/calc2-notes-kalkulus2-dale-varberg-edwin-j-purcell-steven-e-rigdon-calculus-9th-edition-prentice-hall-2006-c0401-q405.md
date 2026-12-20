---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q405"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "7.6 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q405.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int \cos^4 2x\,dx$$

## Hint

Use the half-angle identity twice to lower the power of the cosine.

## Solution

From $\cos^2 2x = \frac{1+\cos 4x}{2}$ we get

$$\cos^4 2x = \left(\frac{1+\cos 4x}{2}\right)^2 = \frac{1}{4} + \frac{1}{2}\cos 4x + \frac{1}{4}\cos^2 4x.$$

Since $\cos^2 4x = \frac{1+\cos 8x}{2}$,

$$\cos^4 2x = \frac{3}{8} + \frac{1}{2}\cos 4x + \frac{1}{8}\cos 8x,$$

Integrating term by term,

$$\int \cos^4 2x\,dx = \boxed{\frac{3x}{8} + \frac{\sin 4x}{8} + \frac{\sin 8x}{64} + C}$$
