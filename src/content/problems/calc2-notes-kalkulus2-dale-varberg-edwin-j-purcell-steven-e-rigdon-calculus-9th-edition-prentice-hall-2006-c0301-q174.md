---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

The **variance** of a continuous random variable, denoted $V(X)$ or $\sigma^2$, is defined to be $V(X) = E[(X - \mu)^2]$, where $\mu$ is the expected value, or mean, of the random variable $X$. Find the variance of the random variable in Problem 37.

## Hint

Use $V(X) = E(X^2) - \mu^2$. The variable in Problem 37 has PDF $f(x) = \frac{15}{512}x^2(4 - x)^2$ on $[0,4]$, with $\mu = 2$ and $E(X^2) = 32/7$.

## Solution

The random variable in Problem 37 has PDF $f(x) = \frac{15}{512}x^2(4 - x)^2$ on $[0, 4]$. Its mean is $\mu = 2$ by symmetry, and from the second moment computed there, $E(X^2) = 32/7$. Therefore
$$V(X) = E[(X - \mu)^2] = E(X^2) - \mu^2 = \frac{32}{7} - 4 = \frac{4}{7}.$$
Equivalently, $V(X) = \int_0^4 (x - 2)^2 f(x)\,dx = \frac{4}{7}$.

$$\boxed{V(X) = \frac{4}{7}}$$
