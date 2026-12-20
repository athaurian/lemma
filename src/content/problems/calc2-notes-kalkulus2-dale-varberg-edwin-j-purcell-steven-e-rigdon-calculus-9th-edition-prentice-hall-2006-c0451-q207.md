---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "9.1 Exercise 42"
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

42. Show that $\{u_n\}$ of Problem 41 is increasing and bounded above by 2.

## Hint

Let $\alpha \in (1,2)$ solve $1.1^\alpha = \alpha$ and prove by induction that $u_n \le \alpha$.

## Solution

Let $g(x) = 1.1^x - x$ on $[0,2]$. Since $g'(x) = 1.1^x \ln 1.1 - 1 < 1.21(0.096) - 1 < 0$, $g$ is decreasing, and $g(1) = 0.1 > 0$, $g(2) = 1.21 - 2 < 0$. So there is exactly one $\alpha \in (1,2)$ with $1.1^\alpha = \alpha$ (numerically $\alpha \approx 1.1118$), and $g(x) > 0$ for $x < \alpha$.

Induction: $u_1 = 0 \le \alpha$. If $u_n \le \alpha$, then $u_{n+1} = 1.1^{u_n} \le 1.1^\alpha = \alpha$ (the exponential is increasing), and

$$u_{n+1} - u_n = 1.1^{u_n} - u_n = g(u_n) \ge 0,$$

because $u_n \le \alpha$. Hence $\{u_n\}$ is increasing and bounded above by $\alpha < 2$.
