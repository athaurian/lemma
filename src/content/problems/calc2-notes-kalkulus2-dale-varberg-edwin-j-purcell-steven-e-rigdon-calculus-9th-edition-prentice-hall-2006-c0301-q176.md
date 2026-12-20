---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q176.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the variance of a random variable is equal to $E(X^2) - \mu^2$ and use this result to find the variance of the random variable in Problem 37.

## Hint

Expand $(X - \mu)^2$ and use linearity of expectation, with $E(X) = \mu$ and $\mu$ constant.

## Solution

Let $\mu = E(X)$. Expanding the square inside the definition,
$$V(X) = E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2].$$
By linearity of expectation,
$$V(X) = E(X^2) - 2\mu E(X) + \mu^2 = E(X^2) - 2\mu^2 + \mu^2 = E(X^2) - \mu^2.$$

For the random variable in Problem 37, with PDF $f(x) = \frac{15}{512}x^2(4 - x)^2$ on $[0, 4]$, the mean is $\mu = 2$ and $E(X^2) = 32/7$. Hence
$$V(X) = E(X^2) - \mu^2 = \frac{32}{7} - 4 = \frac{4}{7}.$$

$$\boxed{V(X) = E(X^2) - \mu^2, \quad \text{and for Problem 37's variable } V(X) = \frac{4}{7}}$$
