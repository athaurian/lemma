---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q175"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q175.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

Find the variance of the random variable in Problem 38.

## Hint

Use $V(X) = E(X^2) - \mu^2$. The variable in Problem 38 has PDF $f(x) = \frac{3}{256}x(8 - x)$ on $[0,8]$, with $\mu = 4$ and $E(X^2) = 96/5$.

## Solution

The random variable in Problem 38 has PDF $f(x) = \frac{3}{256}x(8 - x)$ on $[0, 8]$, symmetric about 4, so $\mu = 4$. From the second moment computed there, $E(X^2) = 96/5$. Therefore
$$V(X) = E(X^2) - \mu^2 = \frac{96}{5} - 16 = \frac{16}{5}.$$

$$\boxed{V(X) = \frac{16}{5}}$$
