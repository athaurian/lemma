---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q137"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 33
question_label: "Concepts Test 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(0), f'(0), f''(0), \ldots$ all exist, then the Maclaurin series for $f(x)$ converges to $f(x)$ in a neighborhood of $x = 0$.

## Hint

Having all derivatives at $0$ does not prevent the Maclaurin series from being identically zero while the function is not.

## Solution

False. Consider
$$f(x) = \begin{cases} e^{-1/x^2}, & x \ne 0, \\ 0, & x = 0. \end{cases}$$
Every derivative of $f$ exists at $x = 0$, and $f^{(k)}(0) = 0$ for all $k$, because $e^{-1/x^2}$ tends to $0$ faster than any power of $x$ as $x \to 0$.

So the Maclaurin series of $f$ is
$$\sum_{k=0}^{\infty}\frac{f^{(k)}(0)}{k!}x^k = 0 + 0\cdot x + 0\cdot x^2 + \cdots = 0.$$
It converges to $0$ everywhere, but $f(x) = e^{-1/x^2} > 0$ for every $x \ne 0$. Thus the series does not converge to $f(x)$ in any neighborhood of $0$. All derivatives existing at a point is not enough to guarantee that $f$ equals its Maclaurin series there.
