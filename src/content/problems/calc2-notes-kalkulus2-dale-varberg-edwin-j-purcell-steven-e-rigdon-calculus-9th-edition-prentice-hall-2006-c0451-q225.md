---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q225"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.2 Concepts Review 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

3. The geometric series $a + ar + ar^2 + \cdots$ converges if ______; in this case the sum of the series is ______.

## Hint

Look at the ratio $r$ between consecutive terms.

## Solution

The geometric series converges if $|r| < 1$ (equivalently $-1 < r < 1$), and in this case the sum is $\dfrac{a}{1-r}$. Indeed $S_n = a\dfrac{1-r^n}{1-r}$ for $r \neq 1$, and $r^n \to 0$ exactly when $|r| < 1$. If $|r| \ge 1$ the terms do not tend to $0$ (or they alternate without shrinking), so the series diverges.
