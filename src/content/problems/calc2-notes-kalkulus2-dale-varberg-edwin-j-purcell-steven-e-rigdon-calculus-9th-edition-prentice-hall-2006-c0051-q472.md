---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q472"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review (Sample Test Problems)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-st"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 62 / book p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

Write $\sin 3t$ in terms of $\sin t$. Hint: $3t = 2t + t$.

## Hint

Use the addition identity, then the double-angle identity, then replace $\cos^2 t$ by $1 - \sin^2 t$.

## Solution

$\sin 3t = \sin(2t + t) = \sin 2t\cos t + \cos 2t\sin t = 2\sin t\cos^2 t + (1 - 2\sin^2 t)\sin t$.
With $\cos^2 t = 1 - \sin^2 t$:
$$\sin 3t = 2\sin t(1 - \sin^2 t) + \sin t - 2\sin^3 t = 3\sin t - 4\sin^3 t.$$
