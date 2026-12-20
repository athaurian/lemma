---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "9.4 Concepts Review 4"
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

4. $\sum(3^{k}/k!)$ is an obvious candidate for the ______ Test, whereas $\sum k/(k^{3}-k-1)$ is an obvious candidate for the ______ Test.

## Hint

One series has factorials and powers $r^k$, the other is a rational expression in $k$.

## Solution

The series $\sum \frac{3^k}{k!}$ mixes powers $r^k$ with factorials, so it is an obvious candidate for the **Ratio Test**: $\frac{a_{k+1}}{a_k} = \frac{3}{k+1} \to 0 < 1$, and the series converges.

The series $\sum \frac{k}{k^3-k-1}$ is a rational expression that behaves like $\frac{k}{k^3} = \frac{1}{k^2}$ for large $k$, so it is an obvious candidate for the **Limit Comparison Test** with $b_k = \frac{1}{k^2}$, which converges.
