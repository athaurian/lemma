---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Assume that $a > 0$, $b > 0$. Prove each statement. Hint: Each part requires two proofs: one for $\Rightarrow$ and one for $\Leftarrow$.

(a) $a < b \iff a^{2} < b^{2}$
(b) $a < b \iff \frac{1}{a} > \frac{1}{b}$

## Hint

Use $a^{2}-b^{2} = (a-b)(a+b)$ for (a), and multiply by the positive number $ab$ for (b).

## Solution

(a) If $a < b$, then $a-b < 0$ and $a+b > 0$, so $a^{2}-b^{2} = (a-b)(a+b) < 0$, that is $a^{2} < b^{2}$. Conversely, if $a^{2} < b^{2}$, then $(a-b)(a+b) < 0$. Since $a+b > 0$, we get $a-b < 0$, that is $a < b$.

(b) Since $ab > 0$, the inequality $a < b$ is equivalent to $\frac{a}{ab} < \frac{b}{ab}$, that is $\frac{1}{b} < \frac{1}{a}$, or $\frac{1}{a} > \frac{1}{b}$. Reading the steps backwards proves the converse.
