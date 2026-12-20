---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q435"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 45
question_label: "10.4 Exercise 45"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q435.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

45. $x = \cos t$, $y = \ln(\sec t + \tan t) - \sin t$; $0 \le t \le \frac{\pi}{4}$

## Hint

The derivative of $\ln(\sec t + \tan t)$ is $\sec t$. After squaring, $1 + \tan^2 t = \sec^2 t$ collapses the sum.

## Solution

Here
$$x' = -\sin t, \qquad y' = \sec t - \cos t,$$
so
$$x'^2 + y'^2 = \sin^2 t + \sec^2 t - 2 + \cos^2 t = \sec^2 t - 1 = \tan^2 t.$$
On $\left[0, \frac{\pi}{4}\right]$ the tangent is nonnegative, so the speed is $\tan t$ and
$$L = \int_0^{\pi/4}\tan t\,dt = \left[-\ln(\cos t)\right]_0^{\pi/4} = -\ln\frac{\sqrt{2}}{2} = \frac{1}{2}\ln 2.$$
