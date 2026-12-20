---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q282"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "14.1 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q282.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-18, find $\operatorname{div}\mathbf{F}$ and $\operatorname{curl}\mathbf{F}$.

$$\mathbf{F}(x,y,z) = x^2\mathbf{i} - 2xy\mathbf{j} + yz^2\mathbf{k}$$

## Hint

For $\mathbf{F} = M\mathbf{i} + N\mathbf{j} + P\mathbf{k}$, $\operatorname{div}\mathbf{F} = M_x + N_y + P_z$ and $\operatorname{curl}\mathbf{F} = (P_y - N_z)\mathbf{i} + (M_z - P_x)\mathbf{j} + (N_x - M_y)\mathbf{k}$.

## Solution

Here $M = x^2$, $N = -2xy$, $P = yz^2$.
$$\operatorname{div}\mathbf{F} = 2x - 2x + 2yz = 2yz.$$
$$\operatorname{curl}\mathbf{F} = (z^2 - 0)\mathbf{i} + (0 - 0)\mathbf{j} + (-2y - 0)\mathbf{k} = z^2\mathbf{i} - 2y\mathbf{k}.$$
