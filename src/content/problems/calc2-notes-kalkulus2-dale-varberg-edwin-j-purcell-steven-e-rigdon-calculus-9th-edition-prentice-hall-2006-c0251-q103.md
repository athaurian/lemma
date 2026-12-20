---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 75
question_label: "4.4 Exercise 75"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $\frac12 x|x|$ is an antiderivative of $|x|$, and use this fact to get a simple formula for $\int_a^b |x|\,dx$.

## Hint

Check the derivative separately for $x \ge 0$ (where $\frac12 x|x| = x^2/2$) and $x \le 0$ (where it equals $-x^2/2$).

## Solution

Let $F(x) = \frac12 x|x|$.

- For $x > 0$: $F(x) = \frac12 x^2$, so $F'(x) = x = |x|$.
- For $x < 0$: $F(x) = -\frac12 x^2$, so $F'(x) = -x = |x|$.
- At $x = 0$: $\frac{F(h) - F(0)}{h} = \frac{|h|}{2} \to 0 = |0|$.

So $F'(x) = |x|$ everywhere. By the Second Fundamental Theorem,
$$\int_a^b |x|\,dx = F(b) - F(a) = \boxed{\frac12\left(b|b| - a|a|\right)}.$$
