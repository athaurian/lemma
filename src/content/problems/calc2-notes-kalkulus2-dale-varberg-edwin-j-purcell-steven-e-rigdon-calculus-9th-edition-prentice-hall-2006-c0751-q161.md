---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 12
question_label: "Sample Test Problem 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\iint_G xyz\,dS$, where $G$ is the part of the plane $z = x + y$ above the triangular region with vertices $(0, 0, 0)$, $(1, 0, 0)$, and $(0, 2, 0)$.

## Hint

$dS = \sqrt{3}\,dA$ and on $G$, $xyz = xy(x+y)$.

## Solution

For $z = x + y$, $dS = \sqrt{1 + 1 + 1}\,dA = \sqrt{3}\,dA$, and $xyz = xy(x + y)$. Over the triangle $0 \le x \le 1$, $0 \le y \le 2 - 2x$,
$$\iint xy(x + y)\,dA = \iint x^2y\,dA + \iint xy^2\,dA = \frac{1}{15} + \frac{2}{15} = \frac{1}{5}.$$
Therefore
$$\iint_G xyz\,dS = \boxed{\frac{\sqrt{3}}{5}}.
