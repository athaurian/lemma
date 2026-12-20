---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q286"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "14.1 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q286.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-18, find $\operatorname{div}\mathbf{F}$ and $\operatorname{curl}\mathbf{F}$.

$$\mathbf{F}(x,y,z) = e^{x}\cos y\,\mathbf{i} + e^{x}\sin y\,\mathbf{j} + z\mathbf{k}$$

## Hint

Note that $\dfrac{\partial}{\partial x}(e^{x}\cos y) = e^{x}\cos y$ and $\dfrac{\partial}{\partial x}(e^{x}\sin y) = e^{x}\sin y$.

## Solution

Here $M = e^{x}\cos y$, $N = e^{x}\sin y$, $P = z$.
$$\operatorname{div}\mathbf{F} = e^{x}\cos y + e^{x}\cos y + 1 = 2e^{x}\cos y + 1.$$
$$\operatorname{curl}\mathbf{F} = (0-0)\mathbf{i} + (0-0)\mathbf{j} + (e^{x}\sin y - (-e^{x}\sin y))\mathbf{k} = 2e^{x}\sin y\,\mathbf{k}.$$
