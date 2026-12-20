---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "9.4 Concepts Review 2"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

2. Assume that $a_{k} \ge 0$ and $b_{k} > 0$. The Limit Comparison Test says that if $0 <$ ______ $< \infty$ then $\sum a_{k}$ and $\sum b_{k}$ converge or diverge together.

## Hint

Compare the sizes of the terms through their ratio as $k \to \infty$.

## Solution

The missing expression is $\lim_{k \to \infty} \frac{a_k}{b_k}$. If this limit is a finite positive number $L$, then for large $k$ the terms satisfy $\frac{L}{2}b_k \le a_k \le 2L\,b_k$, so each series is bounded by a multiple of the other. Hence $\sum a_k$ and $\sum b_k$ converge or diverge together.
