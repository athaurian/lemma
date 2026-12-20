---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q138"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q138.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

$$\begin{array}{c|ccccc} x_i & -2 & -1 & 0 & 1 & 2 \\ \hline p_i & 0.2 & 0.2 & 0.2 & 0.2 & 0.2 \end{array}$$

## Hint

For (a), add the probabilities of the values $x_i \ge 2$. For (b), use the definition $E(X) = \sum x_i p_i$.

## Solution

Each of the five values $-2, -1, 0, 1, 2$ has probability $0.2$.

(a) The only value at least 2 is 2, so
$$P(X \ge 2) = 0.2.$$

(b) Weight each value by its probability:
$$E(X) = 0.2(-2 - 1 + 0 + 1 + 2) = 0.2(0) = 0.$$

The distribution is symmetric about 0, which confirms the mean.

$$\boxed{(a)\ 0.2 \qquad (b)\ 0}$$
