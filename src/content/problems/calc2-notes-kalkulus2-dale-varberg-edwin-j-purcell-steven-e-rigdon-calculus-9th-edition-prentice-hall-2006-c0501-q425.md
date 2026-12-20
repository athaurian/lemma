---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q425"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 35
question_label: "10.4 Exercise 35"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q425.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

35. $x = 2t - 1$, $y = 3t - 4$; $0 \le t \le 3$

## Hint

The curve is a line segment, so its speed is constant. The length is speed times the length of the parameter interval.

## Solution

Here $x' = 2$ and $y' = 3$, so the speed is
$$\sqrt{x'^2 + y'^2} = \sqrt{4 + 9} = \sqrt{13}.$$
Therefore
$$L = \int_0^3 \sqrt{13}\,dt = 3\sqrt{13}.$$

(Geometrically this is the distance from $(-1, -4)$ to $(5, 5)$, which is $\sqrt{6^2 + 9^2} = 3\sqrt{13}$.)
