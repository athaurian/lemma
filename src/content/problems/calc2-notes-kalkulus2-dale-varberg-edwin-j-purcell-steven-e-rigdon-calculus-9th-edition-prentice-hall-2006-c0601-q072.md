---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 40
question_label: "11.7 Exercise 40"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q072.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-40, find the point of the curve at which the curvature is maximum.

$$y = \ln\cos x \quad \text{for} \quad -\pi/2 < x < \pi/2$$

## Hint

$y' = -\tan x$ and $y'' = -\sec^2 x$. Simplify using $1+\tan^2 x = \sec^2 x$.

## Solution

$y' = -\tan x$ and $y'' = -\sec^2 x$, so

$$\kappa = \frac{\sec^2 x}{(1+\tan^2 x)^{3/2}} = \frac{\sec^2 x}{\sec^3 x} = \cos x$$

on $(-\pi/2, \pi/2)$, where $\cos x > 0$. This is largest at $x = 0$, giving the point $(0,0)$ with $\kappa = 1$.
