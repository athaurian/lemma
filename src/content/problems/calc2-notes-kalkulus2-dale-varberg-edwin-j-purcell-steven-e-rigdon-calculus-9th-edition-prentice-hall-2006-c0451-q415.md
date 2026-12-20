---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q415"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "9.5 Exercise 42"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of $y = (\sin x)/x$ and then show that $\int_0^{\infty} (\sin x)/x\, dx$ converges.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

Since $\sin(-x)/(-x) = (\sin x)/x$, the graph is symmetric about the $y$-axis. It crosses the axis at $x = n\pi$ ($n \neq 0$), has damped oscillations of decreasing amplitude, and as $x \to 0$ it tends to $1$ (so the integrand has a removable singularity at $0$).

Convergence: $\int_0^1 \frac{\sin x}{x}dx$ is a proper integral of a bounded function. For the tail, integrate by parts on $[1, R]$:
$$\int_1^R \frac{\sin x}{x}dx = \left[-\frac{\cos x}{x}\right]_1^R - \int_1^R \frac{\cos x}{x^2}dx.$$
As $R \to \infty$, $\frac{\cos R}{R} \to 0$, so the boundary term tends to $\cos 1$. And
$$\int_1^{\infty} \frac{|\cos x|}{x^2}dx \le \int_1^{\infty} \frac{dx}{x^2} < \infty,$$
so the second integral converges absolutely. Hence $\int_0^{\infty} \frac{\sin x}{x}dx$ converges (to $\frac{\pi}{2}$).
