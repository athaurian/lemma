---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q77"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q77.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the graph of
$$f(x) = \begin{cases} -x & \text{if } x < 0 \\ x & \text{if } 0 \le x < 1 \\ 1 + x & \text{if } x \ge 1 \end{cases}$$
Then find each of the following or state that it does not exist.
(a) $\lim_{x\to 0} f(x)$ (b) $\lim_{x\to 1} f(x)$ (c) $f(1)$ (d) $\lim_{x\to 1^-} f(x)$

## Hint

Read each limit from the graph by approaching the point from the side whose formula applies.

## Solution

The graph consists of the ray $y = -x$ for $x < 0$, the segment $y = x$ for $0 \le x < 1$, and the ray $y = 1 + x$ for $x \ge 1$.

(a) Both sides give $0$, so $\lim_{x\to 0} f(x) = 0$.
(b) From the left, $x \to 1$ gives $1$. From the right, $1 + x \to 2$. The one-sided limits differ, so $\lim_{x\to 1} f(x)$ does not exist.
(c) $f(1) = 1 + 1 = 2$.
(d) $\lim_{x\to 1^-} f(x) = 1$.
