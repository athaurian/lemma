---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q433"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 43
question_label: "10.4 Exercise 43"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q433.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

43. $x = 4\sqrt{t}$, $y = t^2 + \frac{1}{2t}$; $\frac{1}{4} \le t \le 1$

## Hint

Compute $x'$ and $y'$ and check that $x'^2 + y'^2 = \left(2t + \frac{1}{2t^2}\right)^2$. Then integrate term by term.

## Solution

Here
$$x' = \frac{2}{\sqrt{t}}, \qquad y' = 2t - \frac{1}{2t^2},$$
so
$$x'^2 + y'^2 = \frac{4}{t} + 4t^2 - \frac{2}{t} + \frac{1}{4t^4} = 4t^2 + \frac{2}{t} + \frac{1}{4t^4} = \left(2t + \frac{1}{2t^2}\right)^2.$$
The speed is $2t + \frac{1}{2t^2}$, hence
$$L = \int_{1/4}^{1}\left(2t + \frac{1}{2t^2}\right)dt = \left[t^2 - \frac{1}{2t}\right]_{1/4}^{1} = \frac{1}{2} - \left(\frac{1}{16} - 2\right) = \frac{39}{16}.$$
