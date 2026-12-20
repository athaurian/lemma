---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q636
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q636.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

An object thrown directly downward from the top of a cliff with an initial velocity of $v_0$ feet per second falls $s = v_0t + 16t^2$ feet in $t$ seconds. If it strikes the ocean below in 3 seconds with a speed of 140 feet per second, how high is the cliff?

## Hint

$v = s' = v_0 + 32t$. Use the speed after 3 seconds to find $v_0$, then evaluate $s$ at $t = 3$.

## Solution

$$v(t) = s'(t) = v_0 + 32t$$

At $t = 3$ the speed is $140$:

$$v_0 + 96 = 140 \quad\Rightarrow\quad v_0 = 44$$

The height of the cliff is the distance fallen in 3 seconds:

$$s(3) = 44\cdot 3 + 16\cdot 9 = 132 + 144 = 276$$

The cliff is $276$ feet high.
