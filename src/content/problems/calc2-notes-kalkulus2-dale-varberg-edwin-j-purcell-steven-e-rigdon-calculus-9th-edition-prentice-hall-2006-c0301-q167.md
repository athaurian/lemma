---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q167.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Use the result in Problem 31 to find $P(X \ge 1)$ in Problems 1, 2, and 5.

## Hint

The complement of $X \ge 1$ is $X < 1$, so $P(X \ge 1) = 1 - P(X < 1)$.

## Solution

By the complement rule, $P(X \ge 1) = 1 - P(X < 1)$.

Problem 1: the values below 1 are just 0, with probability 0.80, so
$$P(X \ge 1) = 1 - 0.80 = 0.20.$$

Problem 2: the only value below 1 is 0, with probability 0.70, so
$$P(X \ge 1) = 1 - 0.70 = 0.30.$$

Problem 5: the smallest value is 1, so $P(X < 1) = 0$ and
$$P(X \ge 1) = 1 - 0 = 1.$$

$$\boxed{\text{Problem 1: } 0.20 \qquad \text{Problem 2: } 0.30 \qquad \text{Problem 5: } 1}$$
