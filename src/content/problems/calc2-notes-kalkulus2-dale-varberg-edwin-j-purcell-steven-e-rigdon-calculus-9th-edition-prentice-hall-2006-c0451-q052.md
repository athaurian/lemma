---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q052"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "8.4 Exercise 40"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Suppose that $f$ is continuous on $[0,\infty)$ except at $x=1$, where $\lim_{x\to1}|f(x)| = \infty$. How would you define $\int_0^\infty f(x)\,dx$?

## Hint

Split the interval at the singular point $x=1$ and at some ordinary point such as $x=2$, and require each piece to converge.

## Solution

Break the interval at the singular point $x=1$ and at an ordinary point beyond it, say $x=2$, and define

$$\int_0^\infty f(x)\,dx = \lim_{a \to 1^-}\int_0^a f(x)\,dx + \lim_{b \to 1^+}\int_b^2 f(x)\,dx + \lim_{R \to \infty}\int_2^R f(x)\,dx,$$

provided all three limits exist and are finite. Equivalently, both $\int_0^1 f(x)\,dx$ (improper at $x=1$) and $\int_1^\infty f(x)\,dx$ (improper at $x=1$ and at $\infty$) must converge. If any one of the limits fails to exist, the integral is said to diverge.