---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q165"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $X$ is a continuous random variable. Explain why $P(X = x) = 0$. Which of the following probabilities are the same? Explain.

$$P(a < X < b), \quad P(a \le X \le b), \quad P(a < X \le b), \quad P(a \le X < b)$$

## Hint

Write $P(X = x)$ as an integral over the single point $x$ and recall that adding or removing an endpoint changes a probability by the probability of that point.

## Solution

Let $f$ be the PDF of $X$. The probability of the single value $x$ is the area under the density over a degenerate interval:
$$P(X = x) = \int_x^x f(t)\,dt = 0.$$
So a continuous random variable assigns probability zero to every individual point.

The four probabilities differ only in whether the endpoints $a$ and $b$ are included. Since
$$P(X = a) = P(X = b) = 0,$$
we have, for example,
$$P(a \le X \le b) = P(a < X < b) + P(X = a) + P(X = b) = P(a < X < b).$$
Applying the same reasoning to one endpoint at a time,
$$P(a < X \le b) = P(a < X < b) + P(X = b) = P(a < X < b),$$
$$P(a \le X < b) = P(a < X < b) + P(X = a) = P(a < X < b).$$
Hence all four probabilities are equal.
