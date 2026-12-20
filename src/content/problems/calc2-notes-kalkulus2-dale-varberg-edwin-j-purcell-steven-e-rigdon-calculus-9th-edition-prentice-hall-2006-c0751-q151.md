---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 2
question_label: "Sample Test Problem 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q151.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\operatorname{div}\mathbf{F}$, $\operatorname{curl}\mathbf{F}$, $\operatorname{grad}(\operatorname{div}\mathbf{F})$, and $\operatorname{div}(\operatorname{curl}\mathbf{F})$ if $\mathbf{F}(x, y, z) = 2xyz\mathbf{i} - 3y^2\mathbf{j} + 2y^2z\mathbf{k}$.

## Hint

Compute the divergence first, then take its gradient. The last quantity is always zero.

## Solution

With $P = 2xyz$, $Q = -3y^2$, $R = 2y^2z$:
$$\operatorname{div}\mathbf{F} = 2yz - 6y + 2y^2,$$
$$\operatorname{curl}\mathbf{F} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) = (4yz,\ 2xy,\ -2xz),$$
$$\operatorname{grad}(\operatorname{div}\mathbf{F}) = (0,\ 2z - 6 + 4y,\ 2y),$$
and $\operatorname{div}(\operatorname{curl}\mathbf{F}) = 0$ because the divergence of a curl always vanishes.
