---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q252"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 75
question_label: "Sample Test 75"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q252.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 222)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A ball is thrown directly upward from a tower 448 feet high with an initial velocity of 48 feet per second. In how many seconds will it strike the ground and with what velocity? Assume that $g = 32$ feet per second per second and neglect air resistance.

## Hint

With upward positive, $s(t) = 448 + 48t - 16t^2$; set $s = 0$.

## Solution

With $a = -32$, $v_0 = 48$ and $s_0 = 448$:
$$v = 48 - 32t, \qquad s = 448 + 48t - 16t^2.$$
The ball hits the ground when $s = 0$:
$$16t^2 - 48t - 448 = 0 \;\Longrightarrow\; t^2 - 3t - 28 = 0 \;\Longrightarrow\; (t-7)(t+4) = 0,$$
so $t = 7$ s (the negative root is discarded). Then
$$v(7) = 48 - 32(7) = -176 \text{ ft/s}.$$
So it strikes the ground after $\boxed{7 \text{ seconds}}$ with velocity $\boxed{-176 \text{ ft/s}}$ (176 ft/s downward).
