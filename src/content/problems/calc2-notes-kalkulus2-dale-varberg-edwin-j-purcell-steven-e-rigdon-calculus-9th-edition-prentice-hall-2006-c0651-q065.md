---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 65
question_label: "12.6 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

29. The wave equation of physics is the partial differential equation
$$\frac{\partial^{2}y}{\partial t^{2}}=c^{2}\frac{\partial^{2}y}{\partial x^{2}}$$
where $c$ is a constant. Show that if $f$ is any twice differentiable function then
$$y(x,t)=\frac{1}{2}[f(x-ct)+f(x+ct)]$$
satisfies this equation.

## Hint

Differentiate twice with respect to each variable, using the Chain Rule, and compare the two results.

## Solution

Differentiating with respect to $t$,
$$y_{t}=\frac{1}{2}\left[-cf'(x-ct)+cf'(x+ct)\right],$$
$$y_{tt}=\frac{1}{2}\left[c^{2}f''(x-ct)+c^{2}f''(x+ct)\right]=c^{2}\cdot\frac{1}{2}\left[f''(x-ct)+f''(x+ct)\right].$$
Differentiating with respect to $x$,
$$y_{x}=\frac{1}{2}\left[f'(x-ct)+f'(x+ct)\right],$$
$$y_{xx}=\frac{1}{2}\left[f''(x-ct)+f''(x+ct)\right].$$
Comparing the two second derivatives gives $y_{tt}=c^{2}y_{xx}$, as required.