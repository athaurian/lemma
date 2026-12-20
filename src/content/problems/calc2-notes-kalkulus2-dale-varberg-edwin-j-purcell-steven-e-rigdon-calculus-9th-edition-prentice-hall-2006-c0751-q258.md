---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q258"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 12
question_label: "Sample Test Problem 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q258.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

$y^{(4)} - 3y'' - 10y = 0$

## Hint

$r^4 - 3r^2 - 10 = (r^2 - 5)(r^2 + 2)$.

## Solution

The auxiliary equation $r^4 - 3r^2 - 10 = (r^2 - 5)(r^2 + 2) = 0$ has roots $\pm\sqrt{5}$ and $\pm i\sqrt{2}$. Hence
$$y = C_1e^{\sqrt{5}x} + C_2e^{-\sqrt{5}x} + C_3\cos\sqrt{2}x + C_4\sin\sqrt{2}x.$$
