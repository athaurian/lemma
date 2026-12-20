---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q429"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 39
question_label: "10.4 Exercise 39"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q429.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

39. $x = 3t^2$, $y = t^3$; $0 \le t \le 2$

## Hint

Factor the sum of squares as $9t^2(4 + t^2)$ and substitute $u = 4 + t^2$.

## Solution

Here $x' = 6t$ and $y' = 3t^2$, so
$$x'^2 + y'^2 = 36t^2 + 9t^4 = 9t^2(4 + t^2),$$
and the speed is $3t\sqrt{4 + t^2}$ (as $t \ge 0$). Then
$$L = \int_0^2 3t\sqrt{4 + t^2}\,dt = \left[(4 + t^2)^{3/2}\right]_0^2 = 8^{3/2} - 4^{3/2} = 16\sqrt{2} - 8.$$
