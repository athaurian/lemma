---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q140"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q140.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

$$\begin{array}{c|cccc} x_i & 1 & 2 & 3 & 4 \\ \hline p_i & 0.4 & 0.2 & 0.2 & 0.2 \end{array}$$

## Hint

For (a), add the probabilities of the values $x_i \ge 2$. For (b), use the definition $E(X) = \sum x_i p_i$.

## Solution

(a) The values at least 2 are 2, 3 and 4, so
$$P(X \ge 2) = 0.2 + 0.2 + 0.2 = 0.6.$$

(b) Weight each value by its probability:
$$E(X) = 1(0.4) + 2(0.2) + 3(0.2) + 4(0.2) = 0.4 + 0.4 + 0.6 + 0.8 = 2.2.$$

$$\boxed{(a)\ 0.6 \qquad (b)\ 2.2}$$
