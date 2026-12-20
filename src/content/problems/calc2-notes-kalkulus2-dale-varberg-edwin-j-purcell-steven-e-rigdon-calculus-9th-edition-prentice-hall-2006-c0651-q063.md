---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q063"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 63
question_label: "12.6 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

27. If $T=f(x,y,z,w)$ and $x$, $y$, $z$, and $w$ are each functions of $s$ and $t$, write a chain rule for $\partial T/\partial s$.

## Hint

Each intermediate variable contributes one term of the form $T_{x}\,x_{s}$.

## Solution

Each of $x$, $y$, $z$, $w$ depends on $s$, so the Chain Rule gives
$$\frac{\partial T}{\partial s}=\frac{\partial T}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial T}{\partial y}\frac{\partial y}{\partial s}+\frac{\partial T}{\partial z}\frac{\partial z}{\partial s}+\frac{\partial T}{\partial w}\frac{\partial w}{\partial s}.$$
Replacing $s$ by $t$ gives the analogous formula for $\partial T/\partial t$.