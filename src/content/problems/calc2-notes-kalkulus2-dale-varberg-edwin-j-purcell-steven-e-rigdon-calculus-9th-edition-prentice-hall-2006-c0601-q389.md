---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 46
question_label: "12.2 Exercise 46"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q389.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The wave equation $c^2\partial^2u/\partial x^2 = \partial^2u/\partial t^2$ and the heat equation $c\,\partial^2u/\partial x^2 = \partial u/\partial t$ are two of the most important equations in physics ($c$ is a constant). These are called partial differential equations. Show each of the following:

(a) $u = \cos x\cos ct$ and $u = e^x\cosh ct$ satisfy the wave equation.

(b) $u = e^{-ct}\sin x$ and $u = t^{-1/2}e^{-x^2/(4ct)}$ satisfy the heat equation.

## Hint

Compute the partial derivatives on each side and compare.

## Solution

(a) For $u = \cos x\cos ct$: $u_{xx} = -\cos x\cos ct$ and $u_{tt} = -c^2\cos x\cos ct = c^2u_{xx}$ ✓.

For $u = e^x\cosh ct$: $u_{xx} = e^x\cosh ct$ and $u_{tt} = c^2e^x\cosh ct = c^2u_{xx}$ ✓.

(b) For $u = e^{-ct}\sin x$: $u_{xx} = -e^{-ct}\sin x$ and $u_t = -ce^{-ct}\sin x = c\,u_{xx}$ ✓.

For $u = t^{-1/2}e^{-x^2/(4ct)}$: $u_x = -\frac{x}{2ct}u$, so $u_{xx} = \left(-\frac{1}{2ct}+\frac{x^2}{4c^2t^2}\right)u$, while $u_t = \left(-\frac{1}{2t}+\frac{x^2}{4ct^2}\right)u$. Hence

$$c\,u_{xx} = \left(-\frac{1}{2t}+\frac{x^2}{4ct^2}\right)u = u_t.$$
