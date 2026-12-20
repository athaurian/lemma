---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 68
question_label: "68"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $f(x)$ is a continuous function on an interval then so is the function $|f(x)| = \sqrt{(f(x))^2}$.

## Hint

Compose $f$ with the continuous functions $u \mapsto u^2$ and $u \mapsto \sqrt{u}$, or use $||f(x)| - |f(c)|| \le |f(x) - f(c)|$.

## Solution

The function $x \mapsto (f(x))^2$ is continuous on the interval (composition of $f$ with the continuous squaring map), and the square root is continuous on $[0, \infty)$. Since $(f(x))^2 \ge 0$, the composition $\sqrt{(f(x))^2}$ is continuous. Alternatively, by the reverse triangle inequality,
$$\big||f(x)| - |f(c)|\big| \le |f(x) - f(c)|,$$
so continuity of $f$ at $c$ implies continuity of $|f|$ at $c$.
