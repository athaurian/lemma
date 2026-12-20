---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q143"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q143.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

$$p_i = (2 - i)^2/10, \quad x_i = i, \quad i = 0, 1, 2, 3, 4$$

## Hint

Square the distances of $i$ from 2 before dividing by 10, then add the probabilities attached to $i \ge 2$ for (a) and use $E(X) = \sum x_i p_i$ for (b).

## Solution

For $i = 0, 1, 2, 3, 4$ the formula $p_i = (2 - i)^2/10$ gives
$$p_0 = 0.4, \quad p_1 = 0.1, \quad p_2 = 0, \quad p_3 = 0.1, \quad p_4 = 0.4,$$
and these sum to 1.

(a) 
$$P(X \ge 2) = p_2 + p_3 + p_4 = 0 + 0.1 + 0.4 = 0.5.$$

(b) 
$$E(X) = 0(0.4) + 1(0.1) + 2(0) + 3(0.1) + 4(0.4) = 0.1 + 0.3 + 1.6 = 2.$$

The probabilities are symmetric about 2, which confirms the mean.

$$\boxed{(a)\ 0.5 \qquad (b)\ 2}$$
