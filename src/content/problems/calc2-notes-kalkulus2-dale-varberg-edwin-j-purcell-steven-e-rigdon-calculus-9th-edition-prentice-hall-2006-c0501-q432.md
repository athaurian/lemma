---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q432"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 42
question_label: "10.4 Exercise 42"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q432.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

42. $x = \sqrt{1 - t^2}$, $y = 1 - t$; $0 \le t \le \frac{1}{4}$

## Hint

Compute $x'^2 + y'^2$ and use $1 - t^2$ as a common denominator. The antiderivative is $\arcsin t$.

## Solution

Here
$$x' = -\frac{t}{\sqrt{1 - t^2}}, \qquad y' = -1,$$
so
$$x'^2 + y'^2 = \frac{t^2}{1 - t^2} + 1 = \frac{t^2 + 1 - t^2}{1 - t^2} = \frac{1}{1 - t^2}.$$
On $\left[0, \frac{1}{4}\right]$ the speed is $\frac{1}{\sqrt{1 - t^2}}$, hence
$$L = \int_0^{1/4}\frac{dt}{\sqrt{1 - t^2}} = \left[\arcsin t\right]_0^{1/4} = \arcsin\frac{1}{4}.$$
