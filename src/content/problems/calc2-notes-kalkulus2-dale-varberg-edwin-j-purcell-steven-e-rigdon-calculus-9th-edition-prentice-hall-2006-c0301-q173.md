---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q173"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q173.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

A continuous random variable $X$ has PDF $f(x) = \frac{3}{256}x(8 - x)$, $0 \le x \le 8$. Find $E(X^2)$ and $E(X^3)$.

## Hint

Compute $E(X^n) = \int_0^8 x^n f(x)\,dx$ for $n = 2$ and $n = 3$ with the power rule.

## Solution

For $n = 2$,
$$E(X^2) = \frac{3}{256}\int_0^8 x^3(8 - x)\,dx = \frac{3}{256}\left[\frac{8x^4}{4} - \frac{x^5}{5}\right]_0^8 = \frac{3}{256}\left(8192 - \frac{32768}{5}\right) = \frac{3}{256}\cdot\frac{8192}{5} = \frac{96}{5}.$$

For $n = 3$,
$$E(X^3) = \frac{3}{256}\int_0^8 x^4(8 - x)\,dx = \frac{3}{256}\left[\frac{8x^5}{5} - \frac{x^6}{6}\right]_0^8 = \frac{3}{256}\left(\frac{32768}{5} - \frac{32768}{3}\right) = \frac{3}{256}\cdot\frac{32768}{15} = \frac{512}{5}.$$

$$\boxed{E(X^2) = \frac{96}{5} \qquad E(X^3) = \frac{512}{5}}$$
