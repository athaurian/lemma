---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 42
question_label: "4.3 Exercise 42"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $2 \le \int_0^1 \sqrt{4 + x^4}\,dx \le \frac{21}{5}$. (See the hint for Problem 41.)

## Hint

On $[0,1]$, $4 \le 4 + x^4 \le (2 + x^4)^2$, so $2 \le \sqrt{4 + x^4} \le 2 + x^4$.

## Solution

For $0 \le x \le 1$: $4 + x^4 \ge 4$ gives
$$\sqrt{4 + x^4} \ge 2.$$
Also $(2 + x^4)^2 = 4 + 4x^4 + x^8 \ge 4 + x^4$, so
$$\sqrt{4 + x^4} \le 2 + x^4.$$
By the Comparison Property,
$$\int_0^1 2\,dx \le \int_0^1 \sqrt{4 + x^4}\,dx \le \int_0^1 (2 + x^4)\,dx,$$
that is
$$2 \le \int_0^1 \sqrt{4 + x^4}\,dx \le 2 + \frac15 = \frac{11}{5} < \frac{21}{5}.$$
Hence the stated inequality $2 \le \int_0^1 \sqrt{4 + x^4}\,dx \le \boxed{\frac{21}{5}}$ holds (the argument actually gives the sharper upper bound $\frac{11}{5}$).
