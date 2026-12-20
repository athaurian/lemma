---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q848"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 48
question_label: "8.2 Exercise 48"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q848.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

48. Consider $f(x) = n^2 x e^{-nx}$.

(a) Graph $f(x)$ for $n = 1, 2, 3, 4, 5, 6$ on $[0, 1]$ in the same graph window.

(b) For $x > 0$, find $\lim_{n \to \infty} f(x)$.

(c) Evaluate $\int_0^1 f(x)\,dx$ for $n = 1, 2, 3, 4, 5, 6$.

(d) Guess at $\lim_{n \to \infty} \int_0^1 f(x)\,dx$. Then justify your answer rigorously.

## Hint

Each $f_n$ peaks at $x = 1/n$ with height $n/e$, so the graphs form a spike that moves toward $0$. For (c) integrate by parts (or differentiate $xe^{-nx}$).

## Solution

**(a)** $f_n(x) = n^2 x e^{-nx}$ has
$$f_n'(x) = n^2(1 - nx)e^{-nx}$$
so on $[0,1]$ each graph rises from $0$ at $x = 0$ to its maximum at $x = 1/n$, with value $f_n(1/n) = \dfrac{n}{e}$, then decreases. As $n$ grows the spike becomes taller and narrower and moves toward $x = 0$.

**(b)** For fixed $x > 0$:
$$\lim_{n \to \infty} n^2 x e^{-nx} = x \lim_{n \to \infty} \frac{n^2}{e^{nx}} = 0$$
(exponential beats every power, or apply l'Hôpital twice in $n$).

**(c)** Integrate by parts, or note $\frac{d}{dx}\left(-(nx + 1)e^{-nx}\right) = n^2 x e^{-nx}$:
$$\int_0^1 n^2 x e^{-nx}\,dx = \left[-(nx + 1)e^{-nx}\right]_0^1 = -(n + 1)e^{-n} + 1 = 1 - (n+1)e^{-n}$$
For $n = 1, \ldots, 6$ this gives approximately $0.2642$, $0.5940$, $0.8009$, $0.9084$, $0.9596$, $0.9826$.

**(d)** Since $(n+1)e^{-n} \to 0$,
$$\lim_{n \to \infty} \int_0^1 f(x)\,dx = \lim_{n \to \infty} \left(1 - (n+1)e^{-n}\right) = 1$$
This is rigorous: $(n+1)e^{-n} \to 0$ follows from $e^n \ge \frac{n^3}{6}$ (or two applications of l'Hôpital).

$$\boxed{\text{(b) } 0 \qquad \text{(c) } 1 - (n+1)e^{-n} \qquad \text{(d) } 1}$$
