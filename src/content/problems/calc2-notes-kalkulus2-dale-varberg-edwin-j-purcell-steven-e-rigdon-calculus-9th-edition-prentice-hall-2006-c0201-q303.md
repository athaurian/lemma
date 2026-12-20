---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 51
question_label: "4.1 Exercise 51"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 49-52, sketch the graph of the given function over the interval $[a, b]$; then divide $[a, b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = x^2 - 1; \quad a = 2, \ b = 3, \ n = 6$$

## Hint

$f$ is increasing on $[2,3]$, so the circumscribed polygon uses right endpoints.

## Solution

$\Delta x = \frac16$ and $f$ is increasing on $[2,3]$, so
$$A \approx \frac16\sum_{k=1}^{6}\left[\left(2 + \frac{k}{6}\right)^2 - 1\right] = \frac16\cdot\frac{1243}{36} = \boxed{\frac{1243}{216} \approx 5.7546}.$$
