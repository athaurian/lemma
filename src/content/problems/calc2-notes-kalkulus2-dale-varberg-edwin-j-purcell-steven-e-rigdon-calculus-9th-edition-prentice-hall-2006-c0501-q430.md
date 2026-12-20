---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q430"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 40
question_label: "10.4 Exercise 40"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q430.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

40. $x = t + \frac{1}{t}$, $y = \ln t^2$; $1 \le t \le 4$

## Hint

Show that $x'^2 + y'^2$ is a perfect square. It helps that $y = 2\ln t$ on this interval.

## Solution

Here
$$x' = 1 - \frac{1}{t^2}, \qquad y' = \frac{2}{t},$$
so
$$x'^2 + y'^2 = \left(1 - \frac{1}{t^2}\right)^2 + \frac{4}{t^2} = 1 - \frac{2}{t^2} + \frac{1}{t^4} + \frac{4}{t^2} = \left(1 + \frac{1}{t^2}\right)^2.$$
Since $t > 0$, the speed is $1 + \frac{1}{t^2}$ and
$$L = \int_1^4\left(1 + \frac{1}{t^2}\right)dt = \left[t - \frac{1}{t}\right]_1^4 = \left(4 - \frac{1}{4}\right) - 0 = \frac{15}{4}.$$
