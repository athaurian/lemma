---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q358"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q358.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Starting at noon, airplane A flies due north at 400 miles per hour. Starting 1 hour later, airplane B flies due east at 300 miles per hour. Neglecting the curvature of the Earth and assuming that they fly at the same altitude, find a formula for $D(t)$, the distance between the two airplanes $t$ hours after noon. Hint: There will be two formulas for $D(t)$, one if $0 < t < 1$ and the other if $t \ge 1$.

## Hint

Place the starting airport at the origin. For $t < 1$ only A is in the air. For $t \ge 1$ use the Pythagorean theorem with A's northward displacement and B's eastward displacement.

## Solution

Put the airport at the origin, with north along the positive $y$-axis and east along the positive $x$-axis.

Airplane A leaves at noon, so at time $t$ it is at $(0, 400t)$.

Airplane B leaves one hour later, so for $t \ge 1$ it is at $(300(t - 1), 0)$.

For $0 < t < 1$, B has not yet taken off, so $D(t) = 400t$.

For $t \ge 1$, the two positions are the legs of a right triangle:
$$D(t) = \sqrt{(400t)^2 + (300(t - 1))^2} = 100\sqrt{16t^2 + 9(t - 1)^2} = 100\sqrt{25t^2 - 18t + 9}.$$

At $t = 1$ both formulas give $400$.
