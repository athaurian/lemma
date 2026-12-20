---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 41
question_label: "4.3 Exercise 41"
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

Show that $1 \le \int_0^1 \sqrt{1 + x^4}\,dx \le \frac{6}{5}$. *Hint:* Explain why $1 \le \sqrt{1 + x^4} \le 1 + x^4$ for $x$ in the closed interval $[0, 1]$. Then use the Comparison Property (Theorem B) and the result of Problem 39d.

## Hint

Compare the integrand with $1$ and with $1 + x^4$, then integrate the inequalities over $[0, 1]$.

## Solution

For $0 \le x \le 1$ we have $1 + x^4 \ge 1$, and taking square roots of $1 \le 1 + x^4$ gives
$$1 \le \sqrt{1 + x^4}.$$
Also $1 + x^4 \ge 1$, hence $(1 + x^4)^2 \ge 1 + x^4$ and therefore
$$\sqrt{1 + x^4} \le 1 + x^4.$$
The Comparison Property (if $g \le h$ on $[a,b]$ then $\int_a^b g \le \int_a^b h$) applied to $1 \le \sqrt{1 + x^4} \le 1 + x^4$ on $[0,1]$ gives
$$\int_0^1 1\,dx \le \int_0^1 \sqrt{1 + x^4}\,dx \le \int_0^1 (1 + x^4)\,dx.$$
The outer integrals are $1$ and $1 + \frac15 = \frac65$ (Problem 39d), so
$$1 \le \int_0^1 \sqrt{1 + x^4}\,dx \le \boxed{\frac65}.$$
