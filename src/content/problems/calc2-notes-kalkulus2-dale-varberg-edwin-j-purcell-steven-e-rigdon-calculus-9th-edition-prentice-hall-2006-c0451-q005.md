---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q005"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "8.3 Exercise 40"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f$ be a nonnegative continuous function defined on $0 \le x < \infty$ with $\int_0^{\infty} f(x)\,dx < \infty$. Show that

(a) if $\lim_{x\to\infty} f(x)$ exists it must be $0$;

(b) it is possible that $\lim_{x\to\infty} f(x)$ does not exist.

## Hint

For (a) suppose the limit were positive and compare the integral with a positive constant. For (b) build a function with infinitely many narrow spikes of finite total area.

## Solution

(a) Suppose $L = \lim_{x\to\infty} f(x)$ exists. Because $f \ge 0$ we have $L \ge 0$. If $L > 0$, choose $X$ with $f(x) > L/2$ for $x > X$. Then for $B > X$,

$$\int_X^B f(x)\,dx > \frac{L}{2}(B - X),$$

which grows without bound as $B \to \infty$, contradicting $\int_0^{\infty} f(x)\,dx < \infty$. Hence $L = 0$.

(b) Let $f$ have triangular spikes of height $1$ centered at $x = n$ with base $2/n^2$ for $n = 2, 3, \ldots$, and $f = 0$ elsewhere. Each spike has area $1/n^2$, so

$$\int_0^{\infty} f(x)\,dx = \sum_{n=2}^{\infty} \frac{1}{n^2} < \infty,$$

but $f(n) = 1$ on every spike while $f = 0$ between spikes, so $\lim_{x\to\infty} f(x)$ does not exist.
