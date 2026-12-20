---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Use the fact that $\ln 4 > 1$ to show that $\ln 4^m > m$ for $m > 1$. Conclude that $\ln x$ can be made as large as desired by choosing $x$ sufficiently large. What does this imply about $\lim\limits_{x \to \infty} \ln x$?

## Hint

Write $\ln 4^m = m\ln 4$ and compare with $m$.

## Solution

By the power rule for logarithms, $\ln 4^m = m\ln 4$. Since $\ln 4 > 1$ and $m > 0$,
$$\ln 4^m = m\ln 4 > m \cdot 1 = m.$$

Now let $M > 0$ be any desired bound. Choose an integer $m > M$ and set $x = 4^m$. Then $\ln x = \ln 4^m > m > M$. Since $4^m$ can be taken as large as needed, $\ln x$ can be made as large as desired.

Therefore $\ln x$ is unbounded above and increasing for $x > 0$, so
$$\lim_{x \to \infty} \ln x = \infty.$$
