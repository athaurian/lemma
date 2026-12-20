---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q251"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Give a rigorous proof that if $\lim_{x\to\infty} f(x) = A$ and $\lim_{x\to\infty} g(x) = B$, then
$$\lim_{x\to\infty}[f(x) + g(x)] = A + B.$$

## Hint

Given $\varepsilon > 0$, choose $N_1$ for $f$ with $\varepsilon/2$ and $N_2$ for $g$ with $\varepsilon/2$, then take $N = \max(N_1, N_2)$.

## Solution

Given $\varepsilon > 0$, choose $N_1$ such that $x > N_1$ implies $|f(x) - A| < \varepsilon/2$, and $N_2$ such that $x > N_2$ implies $|g(x) - B| < \varepsilon/2$. For $x > N = \max(N_1, N_2)$,
$$|[f(x) + g(x)] - (A + B)| \le |f(x) - A| + |g(x) - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Hence $\lim_{x\to\infty}[f(x) + g(x)] = A + B$.
