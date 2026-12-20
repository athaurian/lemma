---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 14
question_label: "Sample Test Problem 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\iint_G \mathbf{F}\cdot\mathbf{n}\,dS$, where
$$\mathbf{F} = \sin x\,\mathbf{i} + (1 - \cos x)y\,\mathbf{j} + 4z\,\mathbf{k}$$
and $G$ is the closed surface bounded by $z = \sqrt{9 - x^2 - y^2}$, and $z = 0$ with outward unit normal $\mathbf{n}$.

## Hint

Use Gauss's Theorem: $\operatorname{div}\mathbf{F} = 5$ and the volume is that of the hemisphere.

## Solution

$\operatorname{div}\mathbf{F} = \cos x + (1 - \cos x) + 4 = 5$. The solid is the hemisphere of radius $3$ with volume $\frac{2}{3}\pi(27) = 18\pi$. Hence
$$\iint_G \mathbf{F}\cdot\mathbf{n}\,dS = \iiint 5\,dV = \boxed{90\pi}.
