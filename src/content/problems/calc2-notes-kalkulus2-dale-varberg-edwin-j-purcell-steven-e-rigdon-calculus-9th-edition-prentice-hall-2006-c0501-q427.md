---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q427"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 37
question_label: "10.4 Exercise 37"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q427.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

37. $x = t$, $y = t^{3/2}$; $0 \le t \le 3$

## Hint

Compute $x'^2 + y'^2$ and substitute $u = 1 + \frac{9t}{4}$. The result is a power integral.

## Solution

Here $x' = 1$ and $y' = \frac{3}{2}t^{1/2}$, so
$$x'^2 + y'^2 = 1 + \frac{9t}{4}.$$
With $u = 1 + \frac{9t}{4}$, $du = \frac{9}{4}dt$,
$$L = \int_0^3\sqrt{1 + \frac{9t}{4}}\,dt = \frac{4}{9}\int_1^{31/4}u^{1/2}\,du = \frac{8}{27}\left[\left(\frac{31}{4}\right)^{3/2} - 1\right].$$
Since $\left(\frac{31}{4}\right)^{3/2} = \frac{31\sqrt{31}}{8}$,
$$L = \frac{31\sqrt{31} - 8}{27}.$$
