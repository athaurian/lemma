---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q261"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.2 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q261.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

35. In one version of Zeno's paradox, Achilles can run ten times as fast as the tortoise, but the tortoise has a 100-yard head-start. Achilles cannot catch the tortoise, says Zeno, because when Achilles runs 100 yards the tortoise will have moved 10 yards ahead, when Achilles runs another 10 yards, the tortoise will have moved 1 yard ahead, and so on. Convince Zeno that Achilles will catch the tortoise and tell him exactly how many yards Achilles will have to run to do it.

## Hint

The distances form a geometric series with ratio $\frac{1}{10}$.

## Solution

Zeno splits Achilles's run into stages of $100$, $10$, $1$, $\frac{1}{10}$, ... yards. The stages are infinitely many, but their lengths form a geometric series with ratio $\frac{1}{10}$, whose sum is finite:

$$100 + 10 + 1 + \frac{1}{10} + \cdots = \frac{100}{1-\frac{1}{10}} = \frac{100}{9/10} = \frac{1000}{9} = 111\tfrac{1}{9}.$$

So Achilles runs $\frac{1000}{9}$ yards (about $111.1$ yards) and catches the tortoise. Infinitely many stages take only a finite distance, and a finite time, which resolves the paradox.
