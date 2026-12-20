---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 30
question_label: "4.6 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q196.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

On her way to work, Teri noted her speed every 3 minutes. The results are shown in the table below. How far did she drive?

| Time (minutes) | 0 | 3 | 6 | 9 | 12 | 15 | 18 | 21 | 24 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Speed (mi/h) | 0 | 31 | 54 | 53 | 52 | 35 | 31 | 28 | 0 |

## Hint

Distance is the integral of speed. Convert 3 minutes to hours and use the Trapezoidal Rule.

## Solution

Distance is $\int v\,dt$. With $h = 3$ minutes $= \frac{1}{20}$ hour and the Trapezoidal Rule,
$$s \approx \frac{1}{20}\left[\frac{0+0}{2} + 31 + 54 + 53 + 52 + 35 + 31 + 28\right] = \frac{1}{20}(284) = \boxed{14.2 \text{ miles}}.$$
