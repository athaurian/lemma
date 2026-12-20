---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q141"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q141.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

$$\begin{array}{c|ccc} x_i & -0.1 & 100 & 1000 \\ \hline p_i & 0.980 & 0.018 & 0.002 \end{array}$$

## Hint

For (a), add the probabilities of the values $x_i \ge 2$. For (b), use the definition $E(X) = \sum x_i p_i$ and keep the decimal places exact.

## Solution

(a) The values at least 2 are 100 and 1000, so
$$P(X \ge 2) = 0.018 + 0.002 = 0.020.$$

(b) Weight each value by its probability:
$$E(X) = (-0.1)(0.980) + 100(0.018) + 1000(0.002) = -0.098 + 1.8 + 2 = 3.702.$$

The rare large values 100 and 1000 pull the mean well above the most probable value $-0.1$.

$$\boxed{(a)\ 0.020 \qquad (b)\ 3.702}$$
