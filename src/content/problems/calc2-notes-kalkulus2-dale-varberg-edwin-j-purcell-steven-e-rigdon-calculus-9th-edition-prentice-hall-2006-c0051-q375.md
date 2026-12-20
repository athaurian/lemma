---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q375"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-ct"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 60 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

If $|r| > 1$, then $\dfrac{1}{1 - |r|} \le \dfrac{1}{1 - r} \le \dfrac{1}{1 + |r|}$.

## Hint

Separate the cases $r > 1$ and $r < -1$ and track the signs.

## Solution

For $|r| > 1$: $1 - |r| < 0$ and $1 - r < 0$ is possible only when $r > 1$, in which case $1 - r = 1 - |r|$ gives equality for the left inequality, while $1 + |r| > 0$ makes the right one trivially true. For $r < -1$, $1 - |r| = 1 + r < 0 \le 1 - r$ and $1 + |r| = 1 - r$, so both inequalities hold.
