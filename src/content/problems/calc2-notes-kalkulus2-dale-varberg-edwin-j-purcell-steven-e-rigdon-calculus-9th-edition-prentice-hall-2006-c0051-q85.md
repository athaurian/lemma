---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q85"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$f(x) = \begin{cases} x^2 & \text{if } x \text{ is rational} \\ x^4 & \text{if } x \text{ is irrational} \end{cases}$$
For what values of $a$ does $\lim_{x\to a} f(x)$ exist?

## Hint

Along rationals the limit would be $a^2$, along irrationals $a^4$. They must agree.

## Solution

Along rational sequences $x \to a$ the values tend to $a^2$, and along irrational sequences to $a^4$. The limit exists exactly when $a^2 = a^4$, that is $a^2(a^2 - 1) = 0$, so $a \in \{-1, 0, 1\}$. At those points $|f(x) - a^2| \le |x^4 - a^4| + |x^2 - a^2|$ can be made small, so the limit exists.
