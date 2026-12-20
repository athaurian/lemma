---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "9.3 Exercise 41"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

41. Let $f$ be continuous, increasing, and concave down on $[1, \infty)$ as in Figure 4. Furthermore, let $A_n$ be the area of the shaded region. Show that $A_n$ is increasing with $n$, that $A_n \le T$ where $T$ is the area of the outlined triangle, and thus that $\lim_{n\to\infty} A_n$ exists.

## Hint

The shaded pieces sit between the curve and the chords. Concavity puts the curve above each chord and below each tangent.

## Solution

Read the shaded region as the area between the curve and the polygonal chord line through $(1, f(1)), (2, f(2)), \ldots, (n, f(n))$, so

$$A_n = \sum_{k=1}^{n-1} a_k, \qquad a_k = \int_k^{k+1} f(x)\,dx - \frac{f(k)+f(k+1)}{2}.$$

**Nonnegative pieces.** Since $f$ is concave down, its graph lies above every chord, so $f(x) \ge$ chord on $[k, k+1]$ and $a_k \ge 0$.

**Increasing.** $A_{n+1} - A_n = a_n \ge 0$, so $\{A_n\}$ is increasing.

**Bounded above.** On $[k, k+1]$ the graph lies below the tangent at the left endpoint and above the tangent at the right endpoint. The piece $a_k$ is therefore contained in the region between these two tangents, whose area is $(1/8)$ times the drop $f'(k) - f'(k+1)$ of the slope (this is the usual Taylor estimate: the gap between chord and curve is $\frac{1}{2}|f''|t(1-t)$ in units of $t = x-k$, and $\int_0^1 t(1-t)\,dt = 1/6 \le 1/8$). Summing telescopes:

$$A_n \le \frac{1}{8}\sum_{k=1}^{n-1}\left[f'(k) - f'(k+1)\right] = \frac{f'(1) - f'(n)}{8} \le \frac{f'(1)}{8}.$$

This fixed bound is the area $T$ of the outlined triangle in Figure 4, so $A_n \le T$.

**Conclusion.** $\{A_n\}$ is increasing and bounded above, so $\lim_{n\to\infty} A_n$ exists by Theorem D.
