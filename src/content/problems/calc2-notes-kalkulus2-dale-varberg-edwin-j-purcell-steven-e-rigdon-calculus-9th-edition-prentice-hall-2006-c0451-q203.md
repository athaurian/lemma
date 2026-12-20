---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.1 Exercise 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Show that $\{u_n\}$ of Problem 37 is bounded above and increasing. Conclude from Theorem D that $\{u_n\}$ converges. Hint: Use mathematical induction.

## Hint

Let $\alpha = \frac{1+\sqrt{13}}{2}$ be the positive fixed point and prove $u_n \le \alpha$ by induction.

## Solution

Let $\alpha = \frac{1+\sqrt{13}}{2}$, the positive root of $x^2 = x + 3$.

**Bounded above.** Claim $u_n \le \alpha$ for all $n$. Base: $u_1 = \sqrt{3} < \alpha \approx 2.3028$. Step: if $u_n \le \alpha$, then $u_{n+1} = \sqrt{3+u_n} \le \sqrt{3+\alpha} = \alpha$, because $\alpha^2 = 3+\alpha$ and $\alpha > 0$.

**Increasing.** Since $u_n \le \alpha$,

$$u_{n+1}^2 - u_n^2 = 3 + u_n - u_n^2 = -(u_n^2 - u_n - 3) = -(u_n - \alpha)\left(u_n - \frac{1-\sqrt{13}}{2}\right) \ge 0,$$

as $u_n \le \alpha$ and $u_n > 0 > \frac{1-\sqrt{13}}{2}$. Hence $u_{n+1} \ge u_n$.

An increasing sequence bounded above converges by Theorem D.
