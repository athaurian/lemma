---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q27"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 63
question_label: "4.3 Exercise 63"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f$ be continuous on $[a, b]$ and thus integrable there. Show that
$$\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx.$$
*Hint:* $-|f(x)| \le f(x) \le |f(x)|$, use Theorem B.

## Hint

Apply the Comparison Property to the inequality $-|f(x)| \le f(x) \le |f(x)|$ and then use the definition of absolute value.

## Solution

For every $x$ in $[a,b]$,
$$-|f(x)| \le f(x) \le |f(x)|.$$
Since $f$ and $|f|$ are continuous, the Comparison Property (Theorem B) gives
$$\int_a^b -|f(x)|\,dx \le \int_a^b f(x)\,dx \le \int_a^b |f(x)|\,dx.$$
By linearity, the left integral is $-\int_a^b |f(x)|\,dx$. So the number $I = \int_a^b f(x)\,dx$ satisfies
$$-\int_a^b |f(x)|\,dx \le I \le \int_a^b |f(x)|\,dx,$$
which means exactly that
$$|I| \le \int_a^b |f(x)|\,dx. \qquad \blacksquare$$
