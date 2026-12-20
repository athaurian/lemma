---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q428"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 38
question_label: "10.4 Exercise 38"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q428.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

38. $x = 2\sin t$, $y = 2\cos t$; $0 \le t \le \pi$

## Hint

Differentiate and use $\sin^2 t + \cos^2 t = 1$. The curve is a semicircle.

## Solution

Here $x' = 2\cos t$ and $y' = -2\sin t$, so
$$x'^2 + y'^2 = 4\cos^2 t + 4\sin^2 t = 4,$$
and the speed is $2$. Hence
$$L = \int_0^{\pi}2\,dt = 2\pi.$$
This is the length of the semicircle of radius $2$.
